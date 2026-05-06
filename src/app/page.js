'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Spieltag from './components/Spieltag'

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="relative bg-[#030d1a]">
      
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden">
        
        {/* Hintergrundbild */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/hero-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
          }}
        />

        {/* Verlauf - auf Mobile dunkler für Lesbarkeit */}
        <div 
          className="absolute inset-0 z-10 lg:hidden"
          style={{
            background: 'linear-gradient(to bottom, rgba(3,13,26,0.85) 0%, rgba(3,13,26,0.6) 50%, rgba(3,13,26,0.95) 100%)',
          }}
        />
        <div 
          className="absolute inset-0 z-10 hidden lg:block"
          style={{
            background: 'linear-gradient(to right, rgba(3,13,26,0.3) 0%, rgba(3,13,26,0.2) 40%, rgba(3,13,26,0.5) 100%)',
          }}
        />

        {/* Navigation */}
        <nav className="absolute top-0 left-0 right-0 z-50">
          <div className="mx-auto flex items-center justify-between" style={{maxWidth: '1600px', paddingLeft: '50px', paddingRight: '50px', paddingTop: '30px', paddingBottom: '30px'}}>
            
            {/* Logo */}
            <div className="flex items-center gap-3 md:gap-5">
              <img 
                src="/logo_white.png" 
                alt="FC Haddeby 04 Logo" 
                className="w-10 h-10 md:w-14 md:h-14 object-contain"
              />
              <span className="text-white font-bold text-xs md:text-base tracking-[0.2em] md:tracking-[0.25em] uppercase">
                FC Haddeby 04
              </span>
            </div>

            {/* Desktop Navigation */}
            <ul className="hidden lg:flex gap-10 xl:gap-14 text-sm tracking-[0.18em] text-white/85 uppercase">
              {['Spieltag', 'Mannschaften', 'Förderer', 'Verein', 'Kontakt'].map((item, i) => (
                <li key={item} className="relative">
                  <a href="#" className="hover:text-[#DD9F1E] transition-colors duration-300 font-medium">
                    {item}
                  </a>
                  {i === 0 && (
                    <div className="absolute -bottom-3 left-0 right-0 h-[2px] bg-[#DD9F1E]" />
                  )}
                </li>
              ))}
            </ul>

            {/* Mobile Burger */}
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-50"
              aria-label="Menü öffnen"
            >
              <span className={`block w-6 h-[2px] bg-[#DD9F1E] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-[2px] bg-[#DD9F1E] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-[2px] bg-[#DD9F1E] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>

          {/* Mobile Menu Overlay */}
          <div className={`lg:hidden fixed inset-0 bg-[#030d1a]/98 backdrop-blur-md z-40 transition-all duration-500 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
            <ul className="flex flex-col items-center justify-center h-full gap-8 text-lg tracking-[0.2em] text-white uppercase">
              {['Spieltag', 'Mannschaften', 'Förderer', 'Verein', 'Kontakt'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    onClick={() => setMenuOpen(false)}
                    className="hover:text-[#DD9F1E] transition-colors duration-300 font-medium"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-20 min-h-screen max-w-[1600px] mx-auto px-6 md:px-12 flex items-center justify-center lg:justify-end pt-24 lg:pt-0">
          <div className="w-full lg:w-[680px] lg:max-w-full lg:pr-8 text-center lg:text-left">
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[#DD9F1E] text-[10px] md:text-xs tracking-[0.3em] md:tracking-[0.35em] uppercase mb-4 md:mb-8 font-semibold"
            >
              FC Haddeby 04
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display text-[40px] sm:text-5xl md:text-6xl xl:text-[64px] uppercase leading-[1] mb-6 md:mb-8 text-white"
            >
              Fussball im Norden.<br />
              Verwurzelt in Haithabu.
            </motion.h1>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 64 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="h-[2px] bg-[#DD9F1E] mb-6 md:mb-8 mx-auto lg:mx-0"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-white/80 text-sm md:text-base mb-8 md:mb-10 max-w-md mx-auto lg:mx-0 leading-relaxed"
            >
              Ein Verein aus dem Norden. Ehrlich, nahbar und mit eigener Identität – 
              für Spieler, Fans und Förderer.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-3 flex-wrap justify-center lg:justify-start"
            >
              <a href="#" className="btn-primary justify-center">
                Spieltag erleben <span className="btn-arrow">›</span>
              </a>
              <a href="#" className="btn-secondary justify-center">
                Förderer werden <span className="btn-arrow">›</span>
              </a>
              <a href="#" className="btn-secondary justify-center">
                Teil des Vereins werden <span className="btn-arrow">›</span>
              </a>
            </motion.div>

          </div>
        </div>

        {/* Goldene Wellen-Linie */}
        <svg 
          className="absolute bottom-0 left-0 w-full z-20 pointer-events-none"
          viewBox="0 0 1920 200"
          preserveAspectRatio="none"
          style={{ height: '20%' }}
        >
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 2.5, delay: 1.4, ease: 'easeOut' }}
            d="M 0,150 Q 480,80 960,140 T 1920,60"
            stroke="#DD9F1E"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>

      </section>
      
      <Spieltag/>
    </main>
  )
}