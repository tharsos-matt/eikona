import Image from 'next/image'
import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
import { SITE_NAME } from '@/lib/site'
import { LeadDaypart } from './lead-daypart'
import { SignupForm } from './signup-form'
import { SPLASH_ID, SplashIntro, splashInit } from './splash-intro'

export default function HomePage() {
  const posts = getAllPosts()

  return (
    <>
      {/* Home only: the splash lives on this route, so deep links never gate. */}
      <div id={SPLASH_ID} className="splash" aria-hidden="true">
        <span className="splash-word">{SITE_NAME}</span>
      </div>
      <script
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: splashInit }}
      />
      <SplashIntro />

      <main className="site-shell">
        <header className="site-header site-header-home">
          <Link className="site-title" href="/">
            {SITE_NAME}
          </Link>
          <Link className="site-nav" href="/about">
            About
          </Link>
          {/* A bad address never leaves. A valid one still posts natively, so Buttondown can redirect for captcha. */}
          <details className="signup-disclosure">
            <summary className="signup-summary">Subscribe</summary>
            <SignupForm />
          </details>
        </header>

        <section
          aria-label="Journal entries"
          className="index-list"
          suppressHydrationWarning
        >
          {posts.some((post) => post.eveningLead) && <LeadDaypart />}
          {posts.map((post, index) => (
            <Link key={post.slug} href={`/${post.slug}`} className="index-entry">
              {(post.eveningLead ? [post.lead, post.eveningLead] : [post.lead]).map(
                (photo, variant) => (
                  <Image
                    key={variant}
                    className={
                      post.eveningLead
                        ? variant === 0
                          ? 'lead-day'
                          : 'lead-evening'
                        : undefined
                    }
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 900px) 100vw, 900px"
                    priority={!post.eveningLead && index === 0}
                    fetchPriority={
                      post.eveningLead && index === 0 ? 'high' : undefined
                    }
                  />
                )
              )}
              <div className="entry-meta">
                <h2>{post.title}</h2>
                <time dateTime={post.date}>{post.displayDate}</time>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </>
  )
}
