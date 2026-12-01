import { Link } from 'react-router-dom'
import InfoPageLayout from '../components/InfoPageLayout.jsx'
import { CONTACT_EMAIL } from '../config/siteConfig.js'

function PrivacyPolicy() {
  return (
    <InfoPageLayout
      title="Privacy Policy"
      eyebrow="YOUR PRIVACY MATTERS"
      description="This policy explains what information Bloggy may handle, why it is used, and the choices available to visitors and account holders."
    >
      <section>
        <h2>1. Scope of this policy</h2>
        <p>
          This Privacy Policy applies to your use of Bloggy, including reading public posts, creating an account, publishing content, and contacting us. We aim to collect only information needed to operate, secure, and improve the website.
        </p>
      </section>

      <section>
        <h2>2. Information we may collect</h2>
        <ul>
          <li><strong>Account information:</strong> details such as your name and email address when you register or use account features.</li>
          <li><strong>Content you provide:</strong> articles, text, images, and other material you choose to upload or publish.</li>
          <li><strong>Messages:</strong> information you include when you contact us or report an issue.</li>
          <li><strong>Technical and usage information:</strong> information such as browser/device details, approximate usage events, and diagnostic or security logs that may be processed by the website or its service providers.</li>
        </ul>
      </section>

      <section>
        <h2>3. How information is used</h2>
        <p>Information may be used to provide account access, display and manage posts, host uploaded media, respond to requests, protect the website from abuse, diagnose errors, understand broad website usage, and meet legal obligations.</p>
      </section>

      <section>
        <h2>4. Public posts and published information</h2>
        <p>
          If you publish a post, the content you choose to publish may be visible to other visitors. Do not include private information in a public post unless you intend to share it. Information you submit privately for account or support purposes is handled for the relevant operational purpose and is not deliberately published as a post.
        </p>
      </section>

      <section>
        <h2>5. Cookies, analytics, and advertising</h2>
        <p>
          Bloggy and its service providers use cookies and similar technologies to keep you signed in, protect the website against abuse, remember your preferences, and measure how the website is used. Blocking essential cookies may prevent sign-in or other features from working.
        </p>
        <p>
          The cookies you may encounter on this website include:
        </p>
        <ul>
          <li><strong>Session cookie:</strong> set by Bloggy to keep you signed in and to secure account actions.</li>
          <li><strong>Analytics cookies</strong> (<code>_ga</code>, <code>_gid</code>): set by Google Analytics to measure visits and understand how the website is used.</li>
          <li><strong>Advertising cookies</strong> (<code>__gads</code>, <code>__gpi</code>, <code>IDE</code> and similar identifiers): set by Google and its partners to serve, limit, and measure advertising.</li>
        </ul>
        <p>
          Third-party vendors, including Google, use cookies to serve ads based on a user&rsquo;s prior visits to this website or other websites. Google&rsquo;s use of advertising cookies enables it and its partners to serve ads to our users based on their visit to this site and/or other sites on the Internet.
        </p>
        <p>
          You may opt out of personalized advertising by visiting <a className="info-page-link" href="https://adssettings.google.com/" rel="noreferrer" target="_blank">Google Ads Settings</a>, and you can opt out of a third-party vendor&rsquo;s use of cookies for personalized advertising at <a className="info-page-link" href="https://www.aboutads.info/choices/" rel="noreferrer" target="_blank">www.aboutads.info</a>. More information about how Google uses information from partner sites is available in <a className="info-page-link" href="https://policies.google.com/technologies/partner-sites" rel="noreferrer" target="_blank">Google&rsquo;s partner-site privacy information</a>.
        </p>
        <p>
          Where required by law, we ask for your consent before setting analytics and advertising cookies, and you can change or withdraw that choice at any time through the consent message on the website or your browser settings.
        </p>
      </section>

      <section>
        <h2>6. Service providers, sharing, and international transfers</h2>
        <p>
          We may share information with service providers that help operate Bloggy, such as hosting, database, media-storage, analytics, security, and advertising providers. They may process information only as needed to provide their services or as otherwise permitted by law. We do not sell your personal information as a standalone product. Information may also be disclosed when legally required or when necessary to protect users, the website, or our rights.
        </p>
        <p>
          These providers may process information in countries other than your own, including the United States, using appropriate safeguards where required by applicable law.
        </p>
      </section>

      <section>
        <h2>7. Data retention and security</h2>
        <p>
          We retain information for as long as reasonably necessary for the purposes described in this policy, including account operation, content management, security, dispute resolution, and legal obligations. We use reasonable safeguards, but no online service or method of storage can be guaranteed completely secure.
        </p>
      </section>

      <section>
        <h2>8. Your rights and choices</h2>
        <p>
          You can choose what to publish publicly and may stop using the website at any time. Depending on where you live, you may also have the right to access the personal information we hold about you, to have inaccurate information corrected, to request deletion or restriction of processing, to object to certain processing, to receive your information in a portable format, and to withdraw any consent you previously gave.
        </p>
        <p>
          To make a request, email <a className="info-page-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We may need to verify your identity before acting on a request, and some requests are subject to technical limits, applicable law, and legitimate retention needs. If you are in the European Economic Area, the United Kingdom, or Switzerland, you also have the right to lodge a complaint with your local data protection authority.
        </p>
      </section>

      <section>
        <h2>9. California residents</h2>
        <p>
          If you are a California resident, you have the right to know what personal information we collect and how it is used, to request deletion or correction of your personal information, to opt out of the &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of personal information (including sharing for cross-context behavioural advertising), and to be free from discrimination for exercising these rights.
        </p>
        <p>
          We do not sell personal information for money. Sharing for personalized advertising can be limited through the consent message on the website and through <a className="info-page-link" href="https://adssettings.google.com/" rel="noreferrer" target="_blank">Google Ads Settings</a>. To make a request, email <a className="info-page-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>

      <section>
        <h2>10. Children&rsquo;s privacy</h2>
        <p>
          Bloggy is not designed to knowingly collect personal information from children without appropriate authorization. If you believe a child has submitted personal information inappropriately, please contact us so that we can review the request.
        </p>
      </section>

      <section>
        <h2>11. Changes to this policy</h2>
        <p>
          We may update this policy to reflect changes to the website, our practices, or applicable requirements. The revised version will be published on this page with an updated date.
        </p>
        <p>
          For privacy questions or requests, email <a className="info-page-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use our <Link className="info-page-link" to="/contact">Contact Us page</Link>.
        </p>
      </section>
    </InfoPageLayout>
  )
}

export default PrivacyPolicy
