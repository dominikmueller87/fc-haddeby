'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { label: 'Spieltag', href: '/spieltag' },
  { label: 'Mannschaften', href: '/mannschaften' },
  { label: 'Förderer', href: '/foerderer' },
  { label: 'Projekte', href: '/projekte' },
  { label: 'Verein', href: '/verein' },
  { label: 'Kontakt', href: '/kontakt' },
]

function isActive(pathname, href) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      <a href="#main" className="skip-link">
        Zum Inhalt springen
      </a>
      <header className="site-header">
        <div className="site-header-inner container-page">
          <Link
            href="/"
            className="flex items-center gap-s2 text-text no-underline"
            aria-label="FC Haddeby 04 Startseite"
          >
            <Image
              src="/logo_white.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
              priority
            />
            <span className="font-display text-h3 uppercase tracking-display text-text leading-none hidden sm:inline">
              FC Haddeby 04
            </span>
          </Link>

          <nav aria-label="Hauptnavigation">
            <ul className="hidden lg:flex items-center gap-s5">
              {NAV_ITEMS.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="nav-link"
                      data-active={active ? 'true' : 'false'}
                      aria-current={active ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden flex flex-col items-center justify-center gap-1 w-10 h-10 border border-border-strong rounded-control bg-transparent text-text cursor-pointer transition-colors hover:border-gold"
          >
            <span
              className={`block w-5 h-px bg-text transition-transform duration-200 ${
                menuOpen ? 'translate-y-1 rotate-45' : ''
              }`}
            />
            <span
              className={`block w-5 h-px bg-text transition-opacity duration-200 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-5 h-px bg-text transition-transform duration-200 ${
                menuOpen ? '-translate-y-1 -rotate-45' : ''
              }`}
            />
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`mobile-menu lg:hidden ${
            menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="container-page py-s6 h-full flex flex-col">
            <ul className="flex flex-col gap-s4 mt-s4">
              {NAV_ITEMS.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="nav-link-mobile"
                      data-active={active ? 'true' : 'false'}
                      aria-current={active ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <p className="eyebrow-subtle mt-auto pt-s5">
              FC Haddeby 04 · Fahrdorf · seit 1906
            </p>
          </div>
        </div>
      </header>
    </>
  )
}
