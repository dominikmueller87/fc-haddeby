import Link from 'next/link'

export default function NotFound() {
  return (
    <main id="main">
      <section className="subhero section-pad-hero bg-navy border-t border-border">
        <div className="container-page">
          <p className="eyebrow">404</p>
          <h1 className="hero-headline text-text mt-s3">Hier wachsen keine Wurzeln.</h1>
          <p className="text-body text-text-muted mt-s4 max-w-narrow">
            Diese Seite gibt es nicht mehr. Ein paar gute Wege gibt es trotzdem.
          </p>

          <div className="flex flex-col gap-s2 mt-s5 sm:flex-row sm:flex-wrap">
            <Link href="/spieltag" className="btn-primary">
              Spieltag
              <span className="btn-arrow" aria-hidden="true">
                -&gt;
              </span>
            </Link>
            <Link href="/mannschaften" className="btn-secondary">
              Mannschaften
            </Link>
            <Link href="/verein" className="btn-secondary">
              Verein
            </Link>
            <Link href="/kontakt" className="btn-secondary">
              Kontakt
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
