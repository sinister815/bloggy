import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getPost, deletePost, getPosts } from '../api/postService'
import { Button, Container, PostCard } from '../components'
import parse from 'html-react-parser'
import { useSelector } from 'react-redux'
import { decodeEntities, stripHtml } from '../utils/html.js'

const DEFAULT_TITLE = 'Bloggy — Read, write, publish'

function setHeadTag(selector, tagName, attrs) {
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = document.createElement(tagName)
    Object.entries(attrs).forEach(([key, value]) => tag.setAttribute(key, value))
    document.head.appendChild(tag)
  }
  return tag
}

function Post() {
  // Result is keyed by slug, so a slug change automatically reads as "loading".
  const [result, setResult] = useState({ slug: null, post: null, error: '' })
  const [actionError, setActionError] = useState('')
  const [related, setRelated] = useState([])
  const { slug } = useParams()
  const navigate = useNavigate()
  const userData = useSelector((state) => state.auth.userData)

  const post = result.slug === slug ? result.post : null
  const error = result.slug === slug ? result.error : ''
  const loading = !post && !error

  // userId is populated by the API, so compare against the populated _id.
  const isAuthor = post && userData ? post.userId?._id === userData._id : false

  useEffect(() => {
    if (!slug) {
      navigate('/')
      return
    }

    let active = true

    getPost(slug)
      .then((res) => {
        if (!active) return
        const found = res.data?.post
        setResult(
          found
            ? { slug, post: found, error: '' }
            : { slug, post: null, error: 'Post not found.' },
        )
      })
      .catch((err) => {
        if (!active) return
        setResult({
          slug,
          post: null,
          error:
            err.response?.status === 404
              ? 'This post does not exist or has been removed.'
              : err.response?.data?.message || 'Could not load this post.',
        })
      })

    return () => {
      active = false
    }
  }, [slug, navigate])

  // Two other posts for the "Read next" block; failure here must never break the page.
  useEffect(() => {
    if (!post?.slug) return

    let active = true

    getPosts({ limit: 12 })
      .then((res) => {
        if (!active) return
        const rows = Array.isArray(res.data?.rows) ? res.data.rows : []
        setRelated(rows.filter((item) => item.slug !== post.slug).slice(0, 2))
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [post])

  // Each post gets its own tab title, description and canonical URL.
  useEffect(() => {
    if (!post) return

    const url = `${window.location.origin}/post/${post.slug}`
    const description = stripHtml(post.content).slice(0, 155)
    const title = decodeEntities(post.title)

    document.title = `${title} — Bloggy`

    setHeadTag('meta[name="description"]', 'meta', { name: 'description' }).setAttribute(
      'content',
      description,
    )
    setHeadTag('meta[property="og:title"]', 'meta', { property: 'og:title' }).setAttribute(
      'content',
      title,
    )
    setHeadTag('meta[property="og:description"]', 'meta', { property: 'og:description' }).setAttribute(
      'content',
      description,
    )
    setHeadTag('meta[property="og:url"]', 'meta', { property: 'og:url' }).setAttribute('content', url)
    setHeadTag('link[rel="canonical"]', 'link', { rel: 'canonical' }).setAttribute('href', url)

    return () => {
      document.title = DEFAULT_TITLE
    }
  }, [post])

  const deleteHandler = async () => {
    if (!post) return
    if (!window.confirm(`Delete "${decodeEntities(post.title)}"? This cannot be undone.`)) return

    setActionError('')
    try {
      await deletePost(post.slug)
      navigate('/')
    } catch (err) {
      setActionError(err.response?.data?.message || 'Could not delete this post.')
    }
  }

  if (loading) {
    return (
      <div className="py-10 sm:py-14">
        <Container>
          <div className="editorial-card animate-pulse rounded-[36px] px-8 py-16 text-center text-slate-500">
            Loading post...
          </div>
        </Container>
      </div>
    )
  }

  if (error) {
    return (
      <div className="py-10 sm:py-14">
        <Container>
          <section className="editorial-card rounded-[36px] px-8 py-16 text-center">
            <h1 className="font-serif text-3xl font-semibold text-slate-900">{error}</h1>
            <p className="mt-4 text-sm text-slate-500">
              Head back to the homepage, or browse the archive for another story.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <Link to="/">
                <Button bgColor="bg-slate-950">Back to home</Button>
              </Link>
              <Link to="/all-posts">
                <Button bgColor="bg-white" textColor="text-slate-700">
                  All posts
                </Button>
              </Link>
            </div>
          </section>
        </Container>
      </div>
    )
  }

  if (!post) return null

  const coverImage = post.featuredImage?.url
  const displayTitle = decodeEntities(post.title)
  const authorName = post.userId?.name || 'the Bloggy team'

  const publishedAt = new Date(post.updatedAt || post.createdAt || '')
  const dateLabel = Number.isNaN(publishedAt.getTime())
    ? ''
    : publishedAt.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  const wordCount = stripHtml(post.content).split(/\s+/).filter(Boolean).length
  const readMinutes = Math.max(1, Math.round(wordCount / 200))

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-500">
          <Link className="font-medium transition hover:text-sky-700" to="/">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2 text-slate-300">
            /
          </span>
          <Link className="font-medium transition hover:text-sky-700" to="/all-posts">
            All posts
          </Link>
          <span aria-hidden="true" className="mx-2 text-slate-300">
            /
          </span>
          <span className="text-slate-700">{displayTitle}</span>
        </nav>

        <article className="editorial-card overflow-hidden rounded-[36px]">
          {coverImage ? (
            <div className="relative flex justify-center border-b border-slate-200/80 bg-slate-100 p-3">
              <img
                src={coverImage}
                alt={displayTitle}
                loading="eager"
                decoding="async"
                className="max-h-[280px] w-full rounded-[28px] object-cover"
              />

              {isAuthor && (
                <div className="absolute right-6 top-6 flex gap-3">
                  <Link to={`/edit-post/${post.slug}`}>
                    <Button bgColor="bg-emerald-600">Edit</Button>
                  </Link>
                  <Button bgColor="bg-red-500" onClick={deleteHandler}>
                    Delete
                  </Button>
                </div>
              )}
            </div>
          ) : (
            isAuthor && (
              <div className="flex justify-end gap-3 border-b border-slate-200/80 px-6 py-4">
                <Link to={`/edit-post/${post.slug}`}>
                  <Button bgColor="bg-emerald-600">Edit</Button>
                </Link>
                <Button bgColor="bg-red-500" onClick={deleteHandler}>
                  Delete
                </Button>
              </div>
            )
          )}

          {post.featuredImage?.credit?.author && (
            <p className="border-b border-slate-200/80 px-6 py-3 text-xs text-slate-500 sm:px-10">
              Photo:{' '}
              {post.featuredImage.credit.pageUrl ? (
                <a
                  href={post.featuredImage.credit.pageUrl}
                  target="_blank"
                  rel="noopener nofollow"
                  className="underline hover:text-slate-700"
                >
                  {post.featuredImage.credit.author}
                </a>
              ) : (
                post.featuredImage.credit.author
              )}{' '}
              / Pixabay
            </p>
          )}

          <div className="px-6 py-8 sm:px-10">
            <div className="mb-4">
              <span className="inline-flex rounded-full bg-sky-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-sky-700">
                Published Story
              </span>
              <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
                {displayTitle}
              </h1>
              <p className="mt-3 flex flex-wrap items-center gap-x-2 text-sm text-slate-500">
                <span>By {authorName}</span>
                {dateLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <time dateTime={publishedAt.toISOString()}>{dateLabel}</time>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{readMinutes} min read</span>
              </p>
            </div>

            {actionError && (
              <p className="mb-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {actionError}
              </p>
            )}

            <div className="post-content">{parse(post.content)}</div>

            <footer className="mt-10 border-t border-slate-200 pt-6 text-sm leading-7 text-slate-600">
              <p className="font-semibold text-slate-900">Written by {authorName}</p>
              <p className="mt-1 max-w-2xl">
                Publishes practical notes on web development, APIs and deployment on Bloggy. Found
                something unclear or out of date? Corrections are welcome.
              </p>
              <Link
                to="/contact"
                className="mt-3 inline-flex rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Contact the author
              </Link>
            </footer>
          </div>
        </article>

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 font-serif text-2xl font-semibold text-slate-900">Read next</h2>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((item) => (
                <div key={item._id}>
                  <PostCard {...item} />
                </div>
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  )
}

export default Post
