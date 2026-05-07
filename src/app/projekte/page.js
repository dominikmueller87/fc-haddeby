'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { completedProjects, projects, projectStats } from '../../data/site'

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
}

function formatEuro(value) {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function ProjektePage() {
  return (
    <main id="main">
      <Hero />
      <ActiveProjectsSection />
      <CompletedProjectsSection />
      <SponsoringCallout />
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
        <p className="eyebrow">Fördern mit Wirkung</p>
        <h1 className="hero-headline text-text mt-s3">Förder-Projekte.</h1>
        <p className="text-body text-text-muted mt-s4 max-w-narrow">
          Jede Unterstützung fließt direkt in das, was unseren Verein lebendig macht: Infrastruktur, echte Begegnung, Ausstattung — und nachhaltige Entwicklung.
        </p>

        <div className="grid grid-cols-2 gap-s4 mt-s6 sm:grid-cols-4">
          {projectStats.map((s) => (
            <div key={s.label}>
              <p className="stat-value tabular-nums">{s.value}</p>
              <p className="stat-label mt-s2">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

function ActiveProjectsSection() {
  return (
    <section className="section-pad bg-navy-deep border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Aktive Projekte</p>
        <h2 className="heading-h2 text-text mt-s2">Hier passiert es gerade.</h2>

        <div className="grid grid-cols-1 gap-s4 mt-s5 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }) {
  const percent = Math.min(100, Math.round((project.raised / project.goal) * 100))

  return (
    <article className="card flex flex-col">
      <div className="flex items-start justify-between gap-s3">
        <div className="min-w-0">
          <p className="stat-label">{project.category}</p>
          <h3 className="heading-h3 text-text mt-s2">{project.name}</h3>
        </div>
        <span className="status-pill" data-tone="gold">Aktiv</span>
      </div>
      <p className="text-body text-text-muted mt-s3 flex-1">{project.impact}</p>

      <div className="mt-s4 flex items-baseline justify-between gap-s2">
        <p className="font-display text-gold text-h3 tabular-nums">{percent} %</p>
        <p className="text-small text-text-muted tabular-nums">
          <span className="text-text font-semibold">{formatEuro(project.raised)}</span>
          <span className="text-text-subtle"> / {formatEuro(project.goal)}</span>
        </p>
      </div>

      <div className="progress-track mt-s2" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="progress-fill"
        />
      </div>

      <div className="mt-s4 pt-s3 border-t border-border flex items-end justify-between gap-s3">
        <div>
          <p className="stat-label">Nächstes Ziel</p>
          <p className="text-small text-text-muted mt-s1">{project.nextMilestone}</p>
        </div>
        <Link href="/kontakt" className="btn-tertiary">
          Beitragen
        </Link>
      </div>
    </article>
  )
}

function CompletedProjectsSection() {
  return (
    <section className="section-pad bg-navy border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Abgeschlossen</p>
        <h2 className="heading-h2 text-text mt-s2">Was schon geschafft ist.</h2>

        <div className="mt-s5 overflow-x-auto -mx-s3 px-s3">
          <table className="data-table min-w-full">
            <thead>
              <tr>
                <th>Projekt</th>
                <th>Kategorie</th>
                <th>Abgeschlossen</th>
                <th className="text-right">Volumen</th>
              </tr>
            </thead>
            <tbody>
              {completedProjects.map((p) => (
                <tr key={p.name}>
                  <td>
                    <p className="text-text font-semibold">{p.name}</p>
                    <p className="text-small text-text-subtle mt-s1">{p.summary}</p>
                  </td>
                  <td className="text-text-muted whitespace-nowrap">{p.category}</td>
                  <td className="text-text-muted whitespace-nowrap">{p.completed}</td>
                  <td className="col-num text-gold font-semibold">{formatEuro(p.finalAmount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function SponsoringCallout() {
  return (
    <section className="section-pad bg-navy-deep border-t border-border">
      <div className="container-narrow text-center">
        <p className="eyebrow-subtle">Sponsoring anfragen</p>
        <h2 className="heading-h2 text-text mt-s2">Eigenes Projekt im Kopf?</h2>
        <p className="text-body text-text-muted mt-s3">
          Du hast eine konkrete Idee, was Haddeby brauchen könnte — Trikots, Bandenwerbung, Spieltagsformat? Wir hören zu und melden uns persönlich.
        </p>
        <div className="mt-s5 flex justify-center">
          <Link href="/kontakt" className="btn-primary">
            Sponsoring anfragen
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
