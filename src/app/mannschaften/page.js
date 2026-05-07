'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import {
  playersByTeam,
  teamHighlights,
  teams,
  trainersByTeam,
} from '../../data/site'

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
}

export default function MannschaftenPage() {
  const [activeTeam, setActiveTeam] = useState(teams[0].id)
  const players = playersByTeam[activeTeam] || []
  const trainers = trainersByTeam[activeTeam] || []
  const team = teams.find((t) => t.id === activeTeam)

  return (
    <main id="main">
      <Hero />
      <TabNav activeTeam={activeTeam} onChange={setActiveTeam} />
      <RosterSection key={activeTeam} team={team} players={players} trainers={trainers} />
      <Conversion />
    </main>
  )
}

function Hero() {
  return (
    <section className="subhero section-pad-hero bg-navy border-t border-border">
      <div className="container-page">
        <p className="eyebrow">Unsere Teams</p>
        <h1 className="hero-headline text-text mt-s3">Unsere Mannschaften.</h1>
        <p className="text-body text-text-muted mt-s4 max-w-narrow">
          32 Spielerinnen und Spieler in fünf Mannschaften. Vom Nachwuchs bis zur Ersten — eine Gemeinschaft, eine Haltung.
        </p>

        <div className="grid grid-cols-3 gap-s4 mt-s6 max-w-narrow">
          {teamHighlights.map((stat) => (
            <div key={stat.label}>
              <p className="stat-value tabular-nums">{stat.value}</p>
              <p className="stat-label mt-s2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TabNav({ activeTeam, onChange }) {
  return (
    <section
      className="bg-navy-deep border-y border-border sticky z-30 backdrop-blur-md"
      style={{
        background: 'rgba(2, 24, 56, 0.85)',
        top: 'var(--height-header)',
      }}
    >
      <div
        className="container-page py-s3 overflow-x-auto"
        role="tablist"
        aria-label="Mannschaften"
      >
        <div className="flex gap-s5 min-w-max">
          {teams.map((team) => {
            const active = team.id === activeTeam
            const count = (playersByTeam[team.id] || []).length
            return (
              <button
                key={team.id}
                onClick={() => onChange(team.id)}
                role="tab"
                aria-selected={active}
                className="relative flex items-baseline gap-s2 py-s2 cursor-pointer bg-transparent border-0 text-text"
              >
                <span
                  className={`text-small font-semibold uppercase tracking-button transition-colors ${
                    active ? 'text-gold' : 'text-text-muted hover:text-text'
                  }`}
                >
                  {team.label}
                </span>
                <span className="text-eyebrow tracking-eyebrow font-mono tabular-nums text-text-subtle">
                  {String(count).padStart(2, '0')}
                </span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-px h-px bg-gold"
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function RosterSection({ team, players, trainers }) {
  return (
    <section className="section-pad bg-navy-deep">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="container-page"
      >
        <p className="eyebrow-subtle">{team.league}</p>
        <h2 className="heading-h2 text-text mt-s2">Kader · {team.label}</h2>

        <div className="grid grid-cols-1 gap-s3 mt-s5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {players.map((player) => (
            <PlayerCard key={`${player.name}-${player.number}`} player={player} />
          ))}
        </div>

        {trainers.length > 0 && (
          <div className="mt-s7">
            <p className="eyebrow-subtle">Trainerteam</p>
            <h3 className="heading-h2 text-text mt-s2">Wer leitet das Training.</h3>

            <div className="grid grid-cols-1 gap-s3 mt-s5 sm:grid-cols-2 lg:grid-cols-3">
              {trainers.map((trainer) => (
                <TrainerCard key={trainer.name} trainer={trainer} />
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  )
}

function PlayerCard({ player }) {
  return (
    <article className="card flex items-center gap-s3">
      <div className="avatar avatar-md relative">
        <span>{player.initials}</span>
        <span className="absolute -bottom-1 -right-1 bg-navy-deep text-gold border border-gold rounded-pill px-s1 text-eyebrow font-mono tabular-nums font-semibold leading-none py-1">
          {player.number}
        </span>
      </div>
      <div className="min-w-0">
        <p className="heading-h3 text-text truncate">{player.name}</p>
        <p className="text-small text-text-muted mt-s1">{player.role}</p>
      </div>
    </article>
  )
}

function TrainerCard({ trainer }) {
  return (
    <article className="card flex items-center gap-s3">
      <div className="avatar avatar-md">
        <span>{trainer.initials}</span>
      </div>
      <div className="min-w-0">
        <p className="stat-label">{trainer.role}</p>
        <p className="heading-h3 text-text mt-s1 truncate">{trainer.name}</p>
      </div>
    </article>
  )
}

function Conversion() {
  return (
    <section className="section-pad bg-navy border-t border-border">
      <div className="container-narrow text-center">
        <p className="eyebrow-subtle">Mitspielen</p>
        <h2 className="heading-h2 text-text mt-s2">
          Komm vorbei. Trainiere mit. Werde Teil von Haddeby.
        </h2>
        <p className="text-body text-text-muted mt-s3">
          Egal ob alte Garde oder neue Schuhe — wer Lust auf ehrlichen Fußball hat, ist willkommen. Probetraining unverbindlich, jederzeit.
        </p>
        <div className="mt-s5 flex justify-center">
          <Link href="/kontakt#probetraining" className="btn-primary">
            Probetraining vereinbaren
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
