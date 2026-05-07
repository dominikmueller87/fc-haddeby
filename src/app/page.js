'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { nextMatch, pathways, values } from '../data/site'

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
}

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <NextMatch />
      <Values />
      <Pathways />
    </main>
  )
}

function Hero() {
  return (
    <section className="hero-min-h section-pad-hero relative overflow-hidden flex items-center">
      <Image
        src="/hero-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 z-0 object-cover object-[42%_center] lg:object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-navy-deep/60"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 70% at 20% 100%, rgba(2,24,56,0.85), transparent 60%), linear-gradient(180deg, rgba(2,24,56,0.55) 0%, rgba(2,24,56,0.65) 60%, rgba(2,24,56,0.85) 100%)',
        }}
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="container-page relative z-20 w-full"
      >
        <div className="max-w-narrow">
          <motion.p variants={fadeIn} className="eyebrow">
            FC Haddeby 04 · Fahrdorf
          </motion.p>

          <motion.h1
            variants={fadeIn}
            className="hero-headline mt-s3"
          >
            Fußball im Norden.<br />
            Verwurzelt in Haithabu.
          </motion.h1>

          <motion.p
            variants={fadeIn}
            className="text-body text-text-muted mt-s4"
          >
            Ein Dorfverein aus dem Norden Schleswig-Holsteins. Seit 1906. Ehrlich, nahbar und mit eigener Identität — für Spieler, Fans und Förderer.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="flex flex-col gap-s4 mt-s5 sm:flex-row sm:items-center"
          >
            <Link href="/verein" className="btn-primary">
              Verein kennenlernen
              <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/spieltag" className="btn-tertiary">
              Nächster Spieltag
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

function NextMatch() {
  return (
    <section className="section-pad bg-navy border-t border-border">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="container-page"
      >
        <p className="eyebrow-subtle">Nächstes Heimspiel</p>
        <h2 className="heading-h2 text-text mt-s2">
          {nextMatch.shortDate} · gegen {nextMatch.opponent}
        </h2>

        <article className="card card-featured mt-s5 grid grid-cols-1 gap-s4 md:grid-cols-3 md:divide-x md:divide-border">
          <MatchFact
            label="Datum & Anpfiff"
            value={`${nextMatch.date}`}
            sub={nextMatch.kickoff}
          />
          <MatchFact
            label="Spielort"
            value={nextMatch.location}
            sub={nextMatch.street}
            className="md:pl-s4"
          />
          <MatchFact
            label="Liga"
            value={nextMatch.league}
            sub={nextMatch.type}
            className="md:pl-s4"
          />
        </article>

        <div className="mt-s4">
          <Link href="/spieltag" className="btn-tertiary">
            Zum Spieltag
          </Link>
        </div>
      </motion.div>
    </section>
  )
}

function MatchFact({ label, value, sub, className = '' }) {
  return (
    <div className={className}>
      <p className="stat-label">{label}</p>
      <p className="text-body text-text mt-s2 font-semibold">{value}</p>
      {sub && <p className="text-small text-text-muted mt-s1">{sub}</p>}
    </div>
  )
}

function Values() {
  return (
    <section className="section-pad bg-navy-deep border-t border-border">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="container-page"
      >
        <p className="eyebrow-subtle">Wofür wir stehen</p>
        <h2 className="heading-h2 text-text mt-s2">Drei Werte. Eine Haltung.</h2>

        <div className="grid grid-cols-1 gap-s4 mt-s5 md:grid-cols-3">
          {values.map((value, i) => (
            <article key={value.title} className="card flex flex-col">
              <p className="font-mono text-small text-text-subtle">0{i + 1}</p>
              <h3 className="heading-h3 text-text mt-s2">{value.title}</h3>
              <p className="text-body text-text-muted mt-s3">{value.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-s4">
          <Link href="/verein" className="btn-tertiary">
            Mehr über uns
          </Link>
        </div>
      </motion.div>
    </section>
  )
}

function Pathways() {
  return (
    <section className="section-pad bg-navy border-t border-border">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="container-page"
      >
        <p className="eyebrow-subtle">Teil von Haddeby</p>
        <h2 className="heading-h2 text-text mt-s2">Drei Wege zu uns.</h2>

        <div className="grid grid-cols-1 gap-s4 mt-s5 md:grid-cols-3">
          {pathways.map((path) => (
            <PathwayCard key={path.title} path={path} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}

function PathwayCard({ path }) {
  return (
    <article className={`card flex flex-col ${path.accent ? 'card-featured' : ''}`}>
      <h3 className="heading-h3 text-text">{path.title}</h3>
      <p className="text-body text-text-muted mt-s3 flex-1">{path.text}</p>
      <div className="mt-s4">
        {path.accent ? (
          <Link href={path.href} className="btn-primary">
            {path.cta}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        ) : (
          <Link href={path.href} className="btn-tertiary">
            {path.cta}
          </Link>
        )}
      </div>
    </article>
  )
}
