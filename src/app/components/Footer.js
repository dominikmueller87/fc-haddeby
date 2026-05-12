import Link from 'next/link'
import { club, footerLinks } from '../../data/site'

export default function Footer() {
  return (
    <footer className="bg-navy-deep border-t border-border">
      <div className="container-page py-s7">
        <div className="grid grid-cols-1 gap-s5 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-h2 uppercase tracking-display text-text leading-none">
              {club.name}
            </p>
            <p className="text-body text-text-muted mt-s3 max-w-[28ch]">
              {club.slogan}
            </p>
            <div className="mt-s4 flex items-center gap-s3">
              <span className="font-mono text-small text-gold tabular-nums">{club.founded}</span>
              <span className="block w-s5 h-px bg-border" aria-hidden="true" />
              <span className="text-small text-text-subtle uppercase tracking-eyebrow">{club.location}</span>
            </div>
          </div>

          <div>
            <p className="stat-label">Schnellzugriff</p>
            <ul className="mt-s3 space-y-s2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-small text-text-muted hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="stat-label">Kontakt</p>
            <address className="not-italic mt-s3 space-y-s2">
              <p className="text-small text-text-muted">
                {club.address.street}<br />
                <span className="tabular-nums">{club.address.zip}</span> {club.address.city}
              </p>
              <p className="text-small">
                <a href={`tel:${club.phone.replace(/\s/g, '')}`} className="text-text-muted hover:text-gold transition-colors tabular-nums">
                  {club.phone}
                </a>
              </p>
              <p className="text-small">
                <a href={`mailto:${club.email}`} className="text-text-muted hover:text-gold transition-colors break-all">
                  {club.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <p className="stat-label">Folge uns</p>
            <ul className="mt-s3 space-y-s2">
              {club.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="text-small text-text-muted hover:text-gold transition-colors inline-flex items-center gap-s2"
                  >
                    <span aria-hidden="true" className="block w-s2 h-px bg-border" />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-s6 pt-s4 border-t border-border flex flex-col gap-s2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-small text-text-subtle">
            (c) {new Date().getFullYear()} {club.name} - Verwurzelt in Haithabu
          </p>
          <ul className="flex gap-s4">
            <li>
              <Link href="/impressum" className="text-small text-text-subtle hover:text-gold transition-colors">
                Impressum
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="text-small text-text-subtle hover:text-gold transition-colors">
                Datenschutz
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
