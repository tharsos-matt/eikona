import Link from 'next/link'
import type { Metadata } from 'next'
import { SITE_NAME } from '@/lib/site'
import { SignupForm } from '../signup-form'

export const metadata: Metadata = {
  title: 'About',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <main className="site-shell">
      <header className="site-header site-header-home">
        <Link className="site-title" href="/">
          {SITE_NAME}
        </Link>
        <Link className="site-nav" href="/about" aria-current="page">
          About
        </Link>
        <details className="signup-disclosure">
          <summary className="signup-summary">Subscribe</summary>
          <SignupForm />
        </details>
      </header>

      <article>
        <header className="post-header">
          <h1>About</h1>
        </header>

        <div className="intro">
          <p>Exploring 35mm film photography and documenting my experience with a 1974 Minolta SRT 102. No editing on the photos, trying to capture what I find interesting, as it is.</p>
          <p>My intention is to document my progress and hopefully become a better photographer. I&apos;ll do a little writing as well. If we are lucky, I might even say something profound on occasion.</p>
        </div>
      </article>
    </main>
  )
}
