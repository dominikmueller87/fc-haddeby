import { club } from '../../data/site'

export const metadata = {
  title: 'Impressum | FC Haddeby 04',
  description:
    'Prototypische Impressum-Seite fuer den FC Haddeby 04 mit Platzhaltern und Review-Hinweis.',
}

export default function ImpressumPage() {
  return (
    <main id="main">
      <section className="subhero section-pad-hero bg-navy border-t border-border">
        <div className="container-page">
          <p className="eyebrow">Rechtliches · Prototyp</p>
          <h1 className="hero-headline text-text mt-s3">Impressum.</h1>
          <p className="text-body text-text-muted mt-s4 max-w-narrow">
            Diese Seite dient nur zur Prototype-Vorschau. Vor einem Live-Gang
            muessen alle Angaben geprueft und rechtlich freigegeben werden.
          </p>
        </div>
      </section>

      <section className="section-pad bg-navy-deep border-t border-border">
        <div className="container-page grid grid-cols-1 gap-s4 lg:grid-cols-2">
          <article className="card">
            <p className="stat-label">Angaben gemaess Paragraph 5 TMG</p>
            <h2 className="heading-h3 text-text mt-s2">{club.name}</h2>
            <p className="text-body text-text-muted mt-s3">
              {club.address.street}
              <br />
              {club.address.zip} {club.address.city}
            </p>
            <p className="text-body text-text-muted mt-s3">
              E-Mail: {club.email}
              <br />
              Telefon: {club.phone}
            </p>
          </article>

          <article className="card">
            <p className="stat-label">Hinweis zum Prototyp</p>
            <h2 className="heading-h3 text-text mt-s2">Noch keine finale Rechtsfassung.</h2>
            <p className="text-body text-text-muted mt-s3">
              Die hier gezeigten Inhalte sind als Platzhalter fuer die
              prototype phase gedacht. Sie muessen vor dem echten Einsatz durch
              eine verantwortliche Stelle geprueft, vervollstaendigt und
              freigegeben werden.
            </p>
            <p className="text-body text-text-muted mt-s3">
              In einem produktiven Umfeld gehoeren dazu unter anderem Angaben
              zu Vertretungsberechtigten, Registereintrag, Umsatzsteuer-ID und
              weiteren Pflichtinformationen, soweit fuer den Verein relevant.
            </p>
          </article>

          <article className="card lg:col-span-2">
            <p className="stat-label">Review-Checkliste</p>
            <h2 className="heading-h3 text-text mt-s2">Vor dem Live-Gang pruefen.</h2>
            <div className="grid grid-cols-1 gap-s3 mt-s4 md:grid-cols-3">
              <div>
                <p className="stat-label">Inhalt</p>
                <p className="text-body text-text-muted mt-s2">
                  Namen, Adressen und Kontaktwege muessen mit den offiziellen
                  Vereinsdaten abgeglichen werden.
                </p>
              </div>
              <div>
                <p className="stat-label">Verantwortung</p>
                <p className="text-body text-text-muted mt-s2">
                  Vertretungs- und Aufsichtsinformationen muessen vollstaendig
                  und aktuell eingetragen werden.
                </p>
              </div>
              <div>
                <p className="stat-label">Freigabe</p>
                <p className="text-body text-text-muted mt-s2">
                  Die finale Fassung muss vor der Veroeffentlichung juristisch
                  geprueft werden.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}
