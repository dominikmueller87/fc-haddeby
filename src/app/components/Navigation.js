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
  const [menuPathname, setMenuPathname] = useState(null)
  const pathname = usePathname()
  const menuVisible = menuOpen && menuPathname === pathname

  function closeMenu() {
    setMenuOpen(false)
    setMenuPathname(null)
  }

  function toggleMenu() {
    if (menuVisible) {
      closeMenu()
      return
    }

    setMenuPathname(pathname)
    setMenuOpen(true)
  }

  useEffect(() => {
    if (!menuVisible) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [menuVisible])

  useEffect(() => {
    if (!menuVisible) {
      return undefined
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setMenuPathname(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuVisible])

  return (
    <>
      <a href="#main" className="skip-link">
        Zum Inhalt springen
      </a>
      <header className="site-header">
        <div className="site-header-inner container-page">
          <Link
            href="/"
            onClick={closeMenu}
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
            onClick={toggleMenu}
            aria-label={menuVisible ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={menuVisible}
            aria-controls="mobile-menu"
            className="lg:hidden flex flex-col items-center justify-center gap-1 w-10 h-10 border border-border-strong rounded-control bg-transparent text-text cursor-pointer transition-colors hover:border-gold"
          >
            <span
              className={`block w-5 h-px bg-text transition-transform duration-200 ${
                menuVisible ? 'translate-y-1 rotate-45' : ''
              }`}
            />
            <span
              className={`block w-5 h-px bg-text transition-opacity duration-200 ${
                menuVisible ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-5 h-px bg-text transition-transform duration-200 ${
                menuVisible ? '-translate-y-1 -rotate-45' : ''
              }`}
            />
          </button>
        </div>

        <div
          id="mobile-menu"
          aria-hidden={!menuVisible}
          inert={!menuVisible ? true : undefined}
          className={`mobile-menu lg:hidden ${
            menuVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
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
                      onClick={closeMenu}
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
