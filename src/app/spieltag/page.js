'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  club,
  directions,
  leagueTable,
  lastResults,
  nextMatch,
  upcomingFixtures,
} from '../../data/site'

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
}

function pad(n) {
  return String(n).padStart(2, '0')
}

export default function SpieltagPage() {
  return (
    <main id="main">
      <Hero />
      <VenueSection />
      <MatchdayBanner />
      <LastResultsSection />
      <FixturesSection />
      <TableSection />
    </main>
  )
}

function Hero() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const target = new Date(nextMatch.iso)
    const tick = () => {
      const diff = target - new Date()
      if (diff > 0) {
        setTime({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        })
      }
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="subhero section-pad-hero bg-navy border-t border-border">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="container-page"
      >
        <p className="eyebrow">Nächstes Heimspiel · {nextMatch.shortDate}</p>
        <h1 className="hero-headline text-text mt-s3">
          FC Haddeby 04<br />
          vs. {nextMatch.opponent}
        </h1>
        <p className="text-body text-text-muted mt-s4 max-w-narrow">
          Heute in Fahrdorf. {nextMatch.kickoff}. Flutlicht. Bratwurst. Kreisklasse.
        </p>

        <div className="grid grid-cols-4 gap-s2 mt-s6 max-w-narrow">
          {[
            { value: time.days, label: 'Tage' },
            { value: time.hours, label: 'Stunden' },
            { value: time.minutes, label: 'Minuten' },
            { value: time.seconds, label: 'Sekunden' },
          ].map((item) => (
            <div key={item.label} className="card text-center px-s2 py-s3">
              <p className="stat-value tabular-nums">{pad(item.value)}</p>
              <p className="stat-label mt-s2">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-s2 mt-s5 sm:flex-row">
          <a href="#anfahrt" className="btn-primary">
            Anfahrt &amp; Infos
            <span className="btn-arrow" aria-hidden="true">→</span>
          </a>
          <a href="#kalender" className="btn-secondary">
            In Kalender speichern
          </a>
        </div>
      </motion.div>
    </section>
  )
}

function VenueSection() {
  return (
    <section id="anfahrt" className="section-pad bg-navy-deep border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Spielort &amp; Anfahrt</p>
        <h2 className="heading-h2 text-text mt-s2">Sportplatz Fahrdorf.</h2>

        <div className="grid grid-cols-1 gap-s4 mt-s5 lg:grid-cols-2">
          <article className="card flex flex-col">
            <p className="stat-label">Adresse</p>
            <p className="heading-h3 text-text mt-s2">{nextMatch.location}</p>
            <p className="text-body text-text-muted mt-s2">
              {nextMatch.street}<br />
              {nextMatch.city}
            </p>

            <p className="stat-label mt-s4">Wegbeschreibung</p>
            <ul className="mt-s2 space-y-s2">
              {directions.map((d) => (
                <li key={d.mode} className="text-small text-text-muted">
                  <span className="text-text font-semibold">{d.mode}:</span> {d.text}
                </li>
              ))}
            </ul>
          </article>

          <article className="card flex flex-col gap-s3">
            <div>
              <p className="stat-label">Wetter zum Anpfiff</p>
              <p className="heading-h2 text-text mt-s2 tabular-nums">{nextMatch.weather.temp}</p>
              <p className="text-small text-text-muted mt-s1">{nextMatch.weather.condition}</p>
            </div>

            <div className="border-t border-border pt-s3">
              <p className="stat-label">Karte</p>
              <a
                href="https://www.openstreetmap.org/?mlat=54.480&mlon=9.580#map=17/54.480/9.580"
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-video bg-navy border border-border rounded-card mt-s2 flex items-center justify-center text-small text-text-muted hover:border-gold hover:text-gold transition-colors cursor-pointer"
              >
                In OpenStreetMap öffnen →
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

function MatchdayBanner() {
  return (
    <section className="section-pad bg-navy border-t border-border">
      <div className="container-page">
        <article className="card card-featured flex flex-col gap-s3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-s3">
            <div className="flex items-end gap-s1 h-s4" aria-hidden="true">
              {[0.4, 0.7, 1, 0.6, 0.8].map((h, i) => (
                <span
                  key={i}
                  className="eq-bar"
                  style={{ height: `${h * 100}%`, animationDelay: `${i * 0.12}s` }}
                />
              ))}
            </div>
            <div>
              <p className="text-body text-text font-semibold uppercase tracking-button">
                Spieltag-Modus
              </p>
              <p className="text-small text-text-muted">
                Anpfiff in Fahrdorf · {nextMatch.kickoff}
              </p>
            </div>
          </div>

          <a href={`tel:${club.phone.replace(/\s/g, '')}`} className="btn-secondary">
            Vereinsheim erreichen
          </a>
        </article>
      </div>
    </section>
  )
}

function ResultPill({ result }) {
  const tone = result === 'sieg' ? 'gold' : result === 'remis' ? 'neutral' : 'muted'
  const labels = { sieg: 'Sieg', remis: 'Remis', niederlage: 'Niederlage' }
  return (
    <span className="status-pill" data-tone={tone}>
      {labels[result]}
    </span>
  )
}

function LastResultsSection() {
  return (
    <section className="section-pad bg-navy-deep border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Letzte Ergebnisse</p>
        <h2 className="heading-h2 text-text mt-s2">Saison-Verlauf.</h2>

        <ul className="mt-s5 space-y-s2">
          {lastResults.map((r, i) => (
            <li key={i} className="card flex flex-col gap-s2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="stat-label">{r.date}</p>
                <p className="text-body text-text mt-s1">
                  {r.home} <span className="text-text-subtle">vs.</span> {r.away}
                </p>
              </div>
              <div className="flex items-center gap-s3">
                <p className="font-mono tabular-nums text-h3 text-text font-semibold">{r.score}</p>
                <ResultPill result={r.result} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function FixturesSection() {
  return (
    <section id="kalender" className="section-pad bg-navy border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Spielplan</p>
        <h2 className="heading-h2 text-text mt-s2">Kommende Spiele.</h2>

        <div className="mt-s5 overflow-x-auto -mx-s3 px-s3">
          <table className="data-table min-w-full">
            <thead>
              <tr>
                <th>Datum</th>
                <th>Anpfiff</th>
                <th>Heim</th>
                <th>Gast</th>
                <th>Ort</th>
              </tr>
            </thead>
            <tbody>
              {upcomingFixtures.map((f, i) => {
                const isHaddeby = f.home.includes('Haddeby') || f.away.includes('Haddeby')
                const isHome = f.home.includes('Haddeby')
                return (
                  <tr key={i} data-highlight={isHaddeby ? 'true' : 'false'}>
                    <td className="whitespace-nowrap">{f.date}</td>
                    <td className="font-mono tabular-nums">{f.kickoff}</td>
                    <td className={isHome ? 'text-text font-semibold' : ''}>{f.home}</td>
                    <td className={!isHome && isHaddeby ? 'text-text font-semibold' : ''}>{f.away}</td>
                    <td>{f.venue}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function TableSection() {
  return (
    <section className="section-pad bg-navy-deep border-t border-border">
      <div className="container-page">
        <p className="eyebrow-subtle">Liga-Tabelle</p>
        <h2 className="heading-h2 text-text mt-s2">Kreisklasse Nord.</h2>

        <div className="mt-s5 overflow-x-auto -mx-s3 px-s3">
          <table className="data-table min-w-full">
            <thead>
              <tr>
                <th className="w-s5">#</th>
                <th>Team</th>
                <th className="text-right">Spiele</th>
                <th className="text-right">Diff.</th>
                <th className="text-right">Punkte</th>
              </tr>
            </thead>
            <tbody>
              {leagueTable.map((row) => (
                <tr key={row.rank} data-highlight={row.highlight ? 'true' : 'false'}>
                  <td className="col-num">{row.rank}</td>
                  <td className={row.highlight ? 'text-gold font-semibold' : 'text-text'}>
                    {row.team}
                  </td>
                  <td className="col-num">{row.games}</td>
                  <td className="col-num">{row.diff}</td>
                  <td className="col-num text-text font-semibold">{row.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
