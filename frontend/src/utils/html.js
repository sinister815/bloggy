const ENTITIES = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&#x27;': "'",
  '&apos;': "'",
  '&nbsp;': ' ',
}

/**
 * Post titles arrive from the API HTML-escaped (e.g. "A &amp; B"). React would
 * render that literally, so decode the common entities before display.
 */
export function decodeEntities(value = '') {
  return String(value).replace(/&(amp|lt|gt|quot|#39|#x27|apos|nbsp);/g, (match) => ENTITIES[match] ?? match)
}

/** Plain text from post HTML, for previews, meta descriptions and aria labels. */
export function stripHtml(html = '') {
  return decodeEntities(String(html).replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
}
