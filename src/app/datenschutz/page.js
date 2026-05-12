export const metadata = {
  title: 'Datenschutz | FC Haddeby 04',
  description:
    'Prototypische Datenschutz-Seite fuer den FC Haddeby 04 mit Review-Hinweisen und Formularinfo.',
}

export default function DatenschutzPage() {
  return (
    <main id="main">
      <section className="subhero section-pad-hero bg-navy border-t border-border">
        <div className="container-page">
          <p className="eyebrow">Datenschutz - Prototyp</p>
          <h1 className="hero-headline text-text mt-s3">Datenschutz.</h1>
          <p className="text-body text-text-muted mt-s4 max-w-narrow">
            Diese Seite beschreibt nur den Prototyp. Vor dem Live-Gang muessen
            alle Inhalte, Prozesse und Hinweise geprueft und aktuell gehalten
            werden.
          </p>
        </div>
      </section>

      <section className="section-pad bg-navy-deep border-t border-border">
        <div className="container-page grid grid-cols-1 gap-s4 lg:grid-cols-3">
          <article className="card">
            <p className="stat-label">Prototyp-Hinweis</p>
            <h2 className="heading-h3 text-text mt-s2">Keine finale Datenschutzerklaerung.</h2>
            <p className="text-body text-text-muted mt-s3">
              Die gezeigten Texte sind Demo-Inhalte fuer den Prototyp und
              ersetzen keine endgueltige Datenschutzerklaerung.
            </p>
          </article>

          <article className="card">
            <p className="stat-label">Kontaktformular</p>
            <h2 className="heading-h3 text-text mt-s2">Nur Browser-Simulation.</h2>
            <p className="text-body text-text-muted mt-s3">
              Das Kontaktformular simuliert das Senden ausschliesslich im
              Browser. Im Prototyp findet keine Server-Submission statt und es
              werden keine Formularinhalte an ein Backend uebermittelt.
            </p>
          </article>

          <article className="card">
            <p className="stat-label">Externe Links</p>
            <h2 className="heading-h3 text-text mt-s2">Hinweise fuer Ausgaenge.</h2>
            <p className="text-body text-text-muted mt-s3">
              Verlinkte externe Seiten oeffnen sich ausserhalb des Prototyps.
              Dort gelten die Datenschutzregeln des jeweiligen Anbieters.
            </p>
          </article>

          <article className="card lg:col-span-3">
            <p className="stat-label">Review</p>
            <h2 className="heading-h3 text-text mt-s2">Vor dem Live-Gang geprueft ablegen.</h2>
            <p className="text-body text-text-muted mt-s3 max-w-narrow">
              Wenn der Prototyp in eine echte Umgebung uebergeht, muessen
              technische Ablaufe, Verantwortlichkeiten und die tatsaechliche
              Datenverarbeitung mit dem finalen Vereinsprozess abgeglichen
              werden.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}
