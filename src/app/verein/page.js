'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { board, clubStats, timeline, valuesLong } from '../../data/site'

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
}

export default function VereinPage() {
  return (
    <main id="main">
      <Hero />
      <ValuesSection />
      <ChronicleSection />
      <BoardSection />
      <StatsSection />
      <Conversion />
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
        <p className="eyebrow">Verein · Geschichte</p>
        <h1 className="hero-headline text-text mt-s3">Vereinsgedächtnis.</h1>
        <p className="text-body text-text-muted mt-s4 max-w-narrow">
          Unsere Wurzeln. Unsere Geschichten. Unsere Werte. Gespielt, gewonnen und gelitten — in Haithabu seit Generationen.
        </p>
      </motion.div>
    </section>
  )
}

function ValuesSection() {
  return (
    <section className="section-pad bg-navy-deep border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Werte</p>
        <h2 className="heading-h2 text-text mt-s2">Drei Säulen. Konkret.</h2>

        <div className="grid grid-cols-1 gap-s4 mt-s5 lg:grid-cols-3">
          {valuesLong.map((value, i) => (
            <article key={value.title} className="card flex flex-col">
              <div className="flex items-baseline justify-between">
                <h3 className="heading-h3 text-text">{value.title}</h3>
                <span className="font-mono text-small text-text-subtle">0{i + 1}</span>
              </div>
              <p className="text-body text-text-muted mt-s3">{value.text}</p>

              <ul className="mt-s4 pt-s3 border-t border-border space-y-s2">
                {value.examples.map((ex) => (
                  <li key={ex} className="text-small text-text-muted flex gap-s2">
                    <span className="text-gold leading-relaxed">·</span>
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ChronicleSection() {
  const featuredIndex = timeline.findIndex((t) => t.featured)
  const [activeIndex, setActiveIndex] = useState(featuredIndex >= 0 ? featuredIndex : 0)
  const active = timeline[activeIndex]

  return (
    <section className="section-pad bg-navy border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Chronik · 1906 bis heute</p>
        <h2 className="heading-h2 text-text mt-s2">Unsere Wegmarken.</h2>

        <div className="overflow-x-auto mt-s5 -mx-s3 px-s3">
          <ul className="flex items-start gap-s4 min-w-max lg:min-w-0 lg:justify-between relative">
            <span aria-hidden="true" className="timeline-line" />
            {timeline.map((entry, index) => {
              const isActive = index === activeIndex
              return (
                <li
                  key={entry.year}
                  className="flex flex-col items-center text-center relative min-w-s7"
                >
                  <button
                    onClick={() => setActiveIndex(index)}
                    className="flex flex-col items-center group cursor-pointer bg-transparent border-0"
                    aria-label={`${entry.year}: ${entry.title}`}
                    aria-pressed={isActive}
                  >
                    <span
                      className="timeline-dot group-hover:border-gold"
                      data-active={isActive ? 'true' : 'false'}
                    />
                    <span
                      className={`mt-s2 font-display text-h3 transition-colors ${
                        isActive ? 'text-gold' : 'text-text-muted group-hover:text-text'
                      }`}
                    >
                      {entry.year}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <motion.article
          key={activeIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="card card-featured mt-s5 grid grid-cols-1 gap-s4 lg:grid-cols-[1fr_2fr] lg:gap-s5"
        >
          <div>
            <p className="font-mono text-small text-gold tabular-nums">{active.year}</p>
            <h3 className="heading-h3 text-text mt-s2">{active.title}</h3>
          </div>
          <p className="text-body text-text-muted">{active.text}</p>
        </motion.article>
      </div>
    </section>
  )
}

function BoardSection() {
  return (
    <section className="section-pad bg-navy-deep border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Vorstand &amp; Gremien</p>
        <h2 className="heading-h2 text-text mt-s2">Die Menschen hinter dem Verein.</h2>
        <p className="text-body text-text-muted mt-s3 max-w-narrow">
          Ehrenamtlich, lokal verwurzelt, immer ansprechbar. Vier Menschen, die den FC Haddeby 04 organisatorisch zusammenhalten.
        </p>

        <div className="grid grid-cols-1 gap-s3 mt-s5 sm:grid-cols-2 lg:grid-cols-4">
          {board.map((person) => (
            <article key={person.name} className="card text-center">
              <div className="avatar avatar-lg mx-auto">
                <span>{person.initials}</span>
              </div>
              <p className="stat-label mt-s4">{person.role}</p>
              <p className="heading-h3 text-text mt-s1">{person.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function StatsSection() {
  return (
    <section className="section-pad bg-navy border-t border-border">
      <div className="container-page grid grid-cols-2 gap-s4 lg:grid-cols-4 lg:divide-x lg:divide-border">
        {clubStats.map((stat, i) => (
          <div key={stat.label} className={i === 0 ? '' : 'lg:pl-s5'}>
            <p className="stat-value tabular-nums">{stat.value}</p>
            <p className="stat-label mt-s2">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Conversion() {
  return (
    <section className="section-pad bg-navy-deep border-t border-border">
      <div className="container-narrow text-center">
        <p className="eyebrow-subtle">Sprich mit uns</p>
        <h2 className="heading-h2 text-text mt-s2">
          Wer mehr wissen will, ist willkommen.
        </h2>
        <p className="text-body text-text-muted mt-s3">
          Geschichten, Archivmaterial, alte Mannschaftsfotos — wir teilen gern, was wir haben.
        </p>
        <div className="mt-s5 flex justify-center">
          <Link href="/kontakt" className="btn-primary">
            Kontakt aufnehmen
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
