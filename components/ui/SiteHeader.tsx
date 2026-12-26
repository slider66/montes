'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CtaLink } from './CtaLink'
import { CloseIcon, MenuIcon } from './Icons'

const WHATSAPP_URL = 'https://wa.me/34633771163?text=Hola%20Montes%2C%20quiero%20encargar%20una%20tortilla.'

export function SiteHeader({ encargosActivo }: { encargosActivo: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const links = [
    { href: '#carta', label: 'La carta' },
    { href: '#origen', label: 'Nuestra historia' },
    { href: '#opiniones', label: 'Opiniones' },
    { href: '#horario', label: 'Horario y local' },
  ]

  const ctaHref = encargosActivo ? '/encargo' : WHATSAPP_URL

  return (
    <header className={`site-header ${scrolled || menuOpen ? 'is-scrolled' : ''}`}>
      <div className="site-canvas header-inner">
        <Link href="/" className="brand-lockup" onClick={() => setMenuOpen(false)}>
          <span className="brand-logo-wrap">
            <Image src="/logo-montes.webp" alt="" width={64} height={64} priority className="brand-logo" />
          </span>
          <span className="brand-copy">
            <span className="brand-name">Montes</span>
            <span className="brand-sub">Café &amp; Tortilla · Desde 2011</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <CtaLink href={ctaHref} external={!encargosActivo} size="small" className="header-cta">
            Encargar
          </CtaLink>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <CloseIcon width={24} height={24} /> : <MenuIcon width={24} height={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navegación móvil"
            className="mobile-nav"
            initial={{ opacity: 1, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="site-canvas mobile-nav-inner">
              {links.map((link) => (
                <Link key={link.href} href={link.href} className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              ))}
              <p className="mobile-nav-meta">C/ Postas, 2 · San Agustín del Guadalix · Todos los días 07:00–14:00</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
