'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { club, directions } from '../../data/site'

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
}

const TOPICS = [
  { value: 'probetraining', label: 'Probetraining' },
  { value: 'sponsoring', label: 'Sponsoring / Förderer' },
  { value: 'mitgliedschaft', label: 'Mitgliedschaft' },
  { value: 'allgemein', label: 'Allgemeines Anliegen' },
]

export default function KontaktPage() {
  return (
    <main id="main">
      <Hero />
      <ContactGrid />
      <ContactForm />
      <DirectionsSection />
      <ProbetrainingSection />
    </main>
  )
}

function Hero() {
  return (
    <section className="subhero section-pad-hero bg-navy border-t border-border">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="container-page"
      >
        <p className="eyebrow">Kontakt · Mitmachen</p>
        <h1 className="hero-headline text-text mt-s3">Sprich mit uns.<br />Persönlich.</h1>
        <p className="text-body text-text-muted mt-s4 max-w-narrow">
          Probetraining, Sponsoring, Mitgliedschaft oder ein Anliegen aus dem Dorf — schreib uns oder ruf einfach an.
        </p>
      </motion.div>
    </section>
  )
}

function ContactGrid() {
  return (
    <section className="section-pad bg-navy-deep border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Direktdraht</p>
        <h2 className="heading-h2 text-text mt-s2">So erreichst du uns.</h2>

        <div className="grid grid-cols-1 gap-s3 mt-s5 sm:grid-cols-2">
          <ContactBlock
            label="Adresse"
            lines={[club.address.street, `${club.address.zip} ${club.address.city}`]}
          />
          <ContactBlock
            label="E-Mail"
            lines={[club.email]}
            href={`mailto:${club.email}`}
          />
          <ContactBlock
            label="Telefon"
            lines={[club.phone]}
            href={`tel:${club.phone.replace(/\s/g, '')}`}
            mono
          />
          <ContactBlock
            label="Geschäftsstelle"
            lines={['Mo–Fr · 17:00–19:00', 'Vor Heimspielen geöffnet']}
          />
        </div>
      </div>
    </section>
  )
}

function ContactBlock({ label, lines, href, mono = false }) {
  const content = (
    <>
      <p className="stat-label">{label}</p>
      <div className="mt-s2 space-y-s1">
        {lines.map((line) => (
          <p key={line} className={`text-body text-text ${mono ? 'tabular-nums' : ''}`}>
            {line}
          </p>
        ))}
      </div>
    </>
  )

  if (href) {
    return (
      <a href={href} className="card block no-underline">
        {content}
      </a>
    )
  }
  return <div className="card">{content}</div>
}

function ContactForm() {
  const [topic, setTopic] = useState('probetraining')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function onSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 600)
  }

  return (
    <section className="section-pad bg-navy border-t border-border">
      <div className="container-page grid grid-cols-1 gap-s5 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow-subtle">Schreib uns</p>
          <h2 className="heading-h2 text-text mt-s2">Eine Nachricht reicht.</h2>
          <p className="text-body text-text-muted mt-s3 max-w-narrow">
            Wähl dein Thema, schreib uns ein paar Zeilen — wir melden uns persönlich, oft am selben Tag.
          </p>
        </div>

        {submitted ? (
          <article className="card card-featured">
            <span className="badge">Eingegangen</span>
            <p className="heading-h3 text-text mt-s3">
              Deine Nachricht ist unterwegs zu uns.
            </p>
            <p className="text-body text-text-muted mt-s3">
              Wir melden uns spätestens innerhalb von zwei Werktagen — meistens schneller.
            </p>
          </article>
        ) : (
          <form onSubmit={onSubmit} className="card flex flex-col gap-s3" noValidate>
            <Field label="Thema" htmlFor="topic">
              <select
                id="topic"
                name="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                required
                className="form-control"
              >
                {TOPICS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Name" htmlFor="name">
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className="form-control"
                placeholder="Dein Name"
              />
            </Field>

            <Field label="E-Mail" htmlFor="email">
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="form-control"
                placeholder="dein@beispiel.de"
              />
            </Field>

            <Field label="Nachricht" htmlFor="message">
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="form-control"
                placeholder="Worum geht es?"
              />
            </Field>

            <button
              type="submit"
              className="btn-primary self-start"
              disabled={submitting}
              aria-busy={submitting}
            >
              {submitting ? 'Wird gesendet …' : 'Nachricht senden'}
              {!submitting && <span className="btn-arrow" aria-hidden="true">→</span>}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

function Field({ label, htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-s1">
      <span className="stat-label">{label}</span>
      {children}
    </label>
  )
}

function DirectionsSection() {
  return (
    <section className="section-pad bg-navy-deep border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Anfahrt</p>
        <h2 className="heading-h2 text-text mt-s2">So findest du uns.</h2>

        <div className="grid grid-cols-1 gap-s4 mt-s5 lg:grid-cols-2">
          <article className="card">
            <p className="stat-label">Wegbeschreibung</p>
            <ul className="mt-s3 space-y-s2">
              {directions.map((d) => (
                <li key={d.mode} className="text-body text-text-muted">
                  <span className="text-text font-semibold">{d.mode}:</span> {d.text}
                </li>
              ))}
            </ul>
          </article>

          <a
            href="https://www.openstreetmap.org/?mlat=54.480&mlon=9.580#map=17/54.480/9.580"
            target="_blank"
            rel="noopener noreferrer"
            className="card flex flex-col items-center justify-center text-center no-underline"
          >
            <p className="stat-label">Karte</p>
            <p className="heading-h3 text-text mt-s2">{club.address.street}</p>
            <p className="text-small text-text-muted mt-s1 tabular-nums">{club.address.zip} {club.address.city}</p>
            <p className="text-small text-gold mt-s4">In OpenStreetMap öffnen →</p>
          </a>
        </div>
      </div>
    </section>
  )
}

function ProbetrainingSection() {
  return (
    <section id="probetraining" className="section-pad bg-navy border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Probetraining</p>
        <h2 className="heading-h2 text-text mt-s2">Komm einfach vorbei.</h2>
        <p className="text-body text-text-muted mt-s3 max-w-narrow">
          Probetraining ist unverbindlich. Bring Sportzeug, Schienbeinschoner — wenn du Schuhe hast, super; ansonsten leihen wir.
        </p>

        <ul className="grid grid-cols-1 gap-s3 mt-s5 sm:grid-cols-2 lg:grid-cols-3">
          {club.trainingTimes.map((t, i) => (
            <li key={i} className="card">
              <p className="stat-label">{t.team}</p>
              <p className="heading-h3 text-text mt-s2">{t.day}</p>
              <p className="font-mono text-small text-gold tabular-nums mt-s1">{t.time}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
