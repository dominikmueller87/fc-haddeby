'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { partnerBenefits, partnerContact, sponsors } from '../../data/site'

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
}

export default function FoererPage() {
  return (
    <main id="main">
      <Hero />
      <MainPartnerSection />
      <PartnerSection
        eyebrow="Premium-Partner"
        title="Auf jedem Trikot, in jedem Stadion."
        items={sponsors.premium}
      />
      <PartnerSection
        eyebrow="Engagement-Partner"
        title="Vor und nach dem Spiel da."
        items={sponsors.engagement}
        elevated
      />
      <Conversion />
      <ContactBlock />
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
        <p className="eyebrow">Partner &amp; Förderer</p>
        <h1 className="hero-headline text-text mt-s3">Unsere Förderer.</h1>
        <p className="text-body text-text-muted mt-s4 max-w-narrow">
          Hinter jedem Flutlichtspiel steht eine starke Gemeinschaft. Unsere Partner und Förderer machen unsere Arbeit möglich — auf und neben dem Platz.
        </p>
      </motion.div>
    </section>
  )
}

function MainPartnerSection() {
  const data = sponsors.main
  return (
    <section className="section-pad bg-navy-deep border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Hauptpartner</p>
        <h2 className="heading-h2 text-text mt-s2">Seit 2019 an unserer Seite.</h2>

        <article className="card card-featured mt-s5">
          <div className="flex flex-col gap-s3 sm:flex-row sm:items-center sm:gap-s4">
            <div className="avatar avatar-square-lg">
              <span>{data.monogram}</span>
            </div>
            <div className="flex-1">
              <span className="badge">{data.eyebrow}</span>
              <h3 className="heading-h2 text-text mt-s2">{data.name}</h3>
            </div>
          </div>
          <p className="text-body text-text-muted mt-s4">{data.impact}</p>
        </article>
      </div>
    </section>
  )
}

function PartnerSection({ eyebrow, title, items, elevated = false }) {
  return (
    <section className={`section-pad border-t border-border ${elevated ? 'bg-navy-deep' : 'bg-navy'}`}>
      <div className="container-page">
        <p className="eyebrow-subtle">{eyebrow}</p>
        <h2 className="heading-h2 text-text mt-s2">{title}</h2>

        <div className="grid grid-cols-1 gap-s4 mt-s5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <PartnerCard key={s.name} sponsor={s} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PartnerCard({ sponsor }) {
  return (
    <article className="card flex flex-col">
      <div className="flex items-center gap-s3">
        <div className="avatar avatar-square-md">
          <span>{sponsor.monogram}</span>
        </div>
        <div className="min-w-0">
          <p className="stat-label">{sponsor.tag}</p>
          <h3 className="heading-h3 text-text mt-s1 truncate">{sponsor.name}</h3>
        </div>
      </div>
      <p className="text-body text-text-muted mt-s3 flex-1">{sponsor.impact}</p>
    </article>
  )
}

function Conversion() {
  return (
    <section className="section-pad bg-navy border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Förderer werden</p>
        <h2 className="heading-h2 text-text mt-s2">Werde Teil der Förderer.</h2>
        <p className="text-body text-text-muted mt-s3 max-w-narrow">
          Partnerschaften ab 250 €/Saison. Persönliches Gespräch garantiert — kein Standardpaket.
        </p>

        <div className="grid grid-cols-1 gap-s4 mt-s5 md:grid-cols-3">
          {partnerBenefits.map((b) => (
            <article key={b.title} className="card">
              <p className="font-display text-gold text-h3">{b.eyebrow}</p>
              <h3 className="heading-h3 text-text mt-s2">{b.title}</h3>
              <p className="text-body text-text-muted mt-s3">{b.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-s5">
          <Link href="/kontakt" className="btn-primary">
            Anfrage starten
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

function ContactBlock() {
  return (
    <section className="section-pad bg-navy-deep border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Direkte Ansprache</p>
        <h2 className="heading-h2 text-text mt-s2">Sprich mit Henning.</h2>

        <article className="card mt-s5 flex flex-col gap-s4 sm:flex-row sm:items-center">
          <div className="avatar avatar-lg">
            <span>{partnerContact.initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="stat-label">{partnerContact.role}</p>
            <p className="heading-h3 text-text mt-s2">{partnerContact.name}</p>
            <div className="flex flex-col gap-s1 mt-s3">
              <a href={`mailto:${partnerContact.email}`} className="text-body text-text-muted hover:text-gold transition-colors break-all">
                {partnerContact.email}
              </a>
              <a href={`tel:${partnerContact.phone.replace(/\s/g, '')}`} className="text-body text-text-muted hover:text-gold transition-colors tabular-nums">
                {partnerContact.phone}
              </a>
            </div>
          </div>
          <Link href="/kontakt" className="btn-secondary">
            Termin vereinbaren
          </Link>
        </article>
      </div>
    </section>
  )
}
