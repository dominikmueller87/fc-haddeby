'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Spieltag() {
  const [time, setTime] = useState({ days: 0, hours: 7, minutes: 48, seconds: 19 })
  const [matchdayMode, setMatchdayMode] = useState(true)

  useEffect(() => {
    const target = new Date()
    target.setHours(target.getHours() + 7)
    target.setMinutes(target.getMinutes() + 48)
    target.setSeconds(target.getSeconds() + 19)

    const interval = setInterval(() => {
      const now = new Date()
      const diff = target - now

      if (diff > 0) {
        setTime({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        })
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const pad = (n) => String(n).padStart(2, '0')

  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-100px' },
    transition: { duration: 0.6 },
  }

  return (
    <section 
      className="relative bg-[#030d1a] overflow-hidden"
      style={{ paddingTop: '120px', paddingBottom: '120px' }}
    >
      
      {/* Flutlicht-Glow rechts */}
      <div 
        className="absolute right-0 top-0 w-1/2 h-full opacity-40 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 90% 20%, rgba(221,159,30,0.15), transparent 50%)',
        }}
      />

      {/* Goldene Welle als Verbindung */}
      <svg 
        className="absolute top-0 left-0 w-full pointer-events-none opacity-30"
        viewBox="0 0 1920 200"
        preserveAspectRatio="none"
        style={{ height: '15%' }}
      >
        <path
          d="M 0,100 Q 480,40 960,80 T 1920,20"
          stroke="#DD9F1E"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      <div 
        className="relative z-10 mx-auto"
        style={{ maxWidth: '1400px', paddingLeft: '32px', paddingRight: '32px' }}
      >
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* LINKE SEITE */}
          <motion.div {...fadeUp}>
            
            {/* Label-Zeile */}
            <div className="flex items-center gap-4 mb-6 flex-wrap">
              <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/60 font-medium">
                Nächstes Heimspiel
              </p>
              <span className="border border-[#DD9F1E]/40 text-[#DD9F1E] text-[10px] tracking-widest uppercase px-3 py-1.5 rounded-full flex items-center gap-2 font-medium">
                <span className="w-1.5 h-1.5 bg-[#DD9F1E] rounded-full animate-pulse" />
                Heute in Fahrdorf
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-display uppercase leading-[1] mb-6 text-white"
                style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}>
              FC Haddeby 04<br />
              vs. TSV Musterstadt
            </h2>

            <div className="h-[2px] w-16 bg-[#DD9F1E] mb-6" />

            <p className="text-white/80 text-sm md:text-base mb-10 leading-relaxed">
              Heute in Fahrdorf. 19:00 Uhr. Flutlicht. Bratwurst. Kreisklasse.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-12">
              <a href="#" className="btn-primary justify-center">
                Spieltag erleben <span className="btn-arrow">›</span>
              </a>
              <a href="#" className="btn-secondary justify-center">
                Anfahrt & Infos <span className="btn-arrow">›</span>
              </a>
            </div>

            {/* Subtext mit Icon */}
            <div className="flex items-start gap-4 text-white/60 text-sm">
              <svg className="w-6 h-6 text-[#DD9F1E] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <div>
                <p className="font-medium text-white/80">Gemeinsam im Norden.</p>
                <p>Für unseren Verein. Für unsere Heimat.</p>
              </div>
            </div>

          </motion.div>

          {/* RECHTE SEITE */}
          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.2 }}>
            
            <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/60 mb-6 font-medium">
              Anpfiff in
            </p>
            
            {/* Countdown */}
            <div className="grid grid-cols-4 gap-2 md:gap-3 mb-6">
              {[
                { value: time.days, label: 'Tage' },
                { value: time.hours, label: 'Std.' },
                { value: time.minutes, label: 'Min.' },
                { value: time.seconds, label: 'Sek.' },
              ].map((item, i) => (
                <div 
                  key={i} 
                  className="border border-[#DD9F1E]/20 rounded-md text-center"
                  style={{ 
                    background: 'rgba(6, 23, 58, 0.6)',
                    padding: '20px 12px',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  <p 
                    className="font-display text-[#DD9F1E] mb-2 leading-none"
                    style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}
                  >
                    {pad(item.value)}
                  </p>
                  <p className="text-white/50 text-[9px] md:text-[10px] tracking-widest uppercase">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Info-Karten Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* Gegner */}
              <div 
                className="border border-[#DD9F1E]/20 rounded-md"
                style={{ background: 'rgba(6, 23, 58, 0.6)', padding: '20px', backdropFilter: 'blur(8px)' }}
              >
                <p className="text-white/50 text-[10px] tracking-widest uppercase mb-3 font-medium">Gegner</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-[#DD9F1E]/40 bg-[#042755] flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#DD9F1E]/60" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L4 6v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V6l-8-4z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm leading-tight">TSV Musterstadt</p>
                    <p className="text-[#DD9F1E] text-xs mt-0.5">Kreisklasse Nord</p>
                  </div>
                </div>
              </div>

              {/* Anpfiff */}
              <div 
                className="border border-[#DD9F1E]/20 rounded-md"
                style={{ background: 'rgba(6, 23, 58, 0.6)', padding: '20px', backdropFilter: 'blur(8px)' }}
              >
                <p className="text-white/50 text-[10px] tracking-widest uppercase mb-3 flex items-center gap-2 font-medium">
                  <svg className="w-3.5 h-3.5 text-[#DD9F1E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Anpfiff
                </p>
                <p className="text-white font-bold text-lg leading-tight">19:00 Uhr</p>
                <p className="text-[#DD9F1E] text-xs mt-1">Samstag, 24. Mai 2025</p>
              </div>

              {/* Austragungsort */}
              <div 
                className="border border-[#DD9F1E]/20 rounded-md"
                style={{ background: 'rgba(6, 23, 58, 0.6)', padding: '20px', backdropFilter: 'blur(8px)' }}
              >
                <p className="text-white/50 text-[10px] tracking-widest uppercase mb-3 flex items-center gap-2 font-medium">
                  <svg className="w-3.5 h-3.5 text-[#DD9F1E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Austragungsort
                </p>
                <p className="text-white font-bold text-sm leading-tight mb-1">Sportplatz Fahrdorf</p>
                <p className="text-white/50 text-xs">Am Sportplatz 1</p>
                <p className="text-white/50 text-xs">24857 Fahrdorf</p>
              </div>

              {/* Wetter */}
              <div 
                className="border border-[#DD9F1E]/20 rounded-md"
                style={{ background: 'rgba(6, 23, 58, 0.6)', padding: '20px', backdropFilter: 'blur(8px)' }}
              >
                <p className="text-white/50 text-[10px] tracking-widest uppercase mb-3 flex items-center gap-2 font-medium">
                  <svg className="w-3.5 h-3.5 text-[#DD9F1E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                  Wetter & Atmosphäre
                </p>
                <p className="text-white font-bold text-lg leading-tight">13°</p>
                <p className="text-[#DD9F1E] text-xs mt-1 mb-1">Bewölkt</p>
                <p className="text-white/50 text-xs">Flutlicht. Beste Bedingungen.</p>
              </div>

            </div>
          </motion.div>
        </div>

        {/* Matchday-Banner */}
        <motion.div 
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 lg:mt-16 border border-[#DD9F1E]/30 rounded-md flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          style={{ background: 'rgba(6, 23, 58, 0.4)', padding: '24px', backdropFilter: 'blur(8px)' }}
        >
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-full border-2 border-[#DD9F1E] flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-[#DD9F1E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </div>
            <div>
              <p className="text-white font-bold text-base tracking-wider uppercase leading-tight">
                Heute ist Spieltag.
              </p>
              <p className="text-white/60 text-sm mt-1">
                Mehr Licht. Mehr Leidenschaft. Mehr Haddeby.
              </p>
            </div>
          </div>
          
          <button
            onClick={() => setMatchdayMode(!matchdayMode)}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <span className="text-[#DD9F1E] text-[10px] tracking-widest uppercase font-medium">
              Matchday-Modus {matchdayMode ? 'aktiv' : 'inaktiv'}
            </span>
            <div className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${matchdayMode ? 'bg-[#DD9F1E]' : 'bg-white/20'}`}>
              <div className={`absolute top-1 w-4 h-4 bg-[#030d1a] rounded-full transition-all duration-300 ${matchdayMode ? 'right-1' : 'left-1'}`} />
            </div>
          </button>
        </motion.div>

      </div>
    </section>
  )
}