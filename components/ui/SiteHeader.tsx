'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CloseIcon, MenuIcon } from './Icons'
import { GOOGLE_MAPS_URL } from '@/lib/contacto'

const SECTION_LINKS = [
  { id: 'carta', hash: '#carta', label: 'La carta' },
  { id: 'desayunos', hash: '#desayunos', label: 'Desayunos' },
  { id: 'catering', hash: '#catering', label: 'Catering' },
  { id: 'origen', hash: '#origen', label: 'Nuestra historia' },
  { id: 'horario', hash: '#horario', label: 'Horario y local' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const reducedMotion = useReducedMotion()
  const pathname = usePathname()
  const onHome = pathname === '/'
  const navLinks = SECTION_LINKS.map((l) => ({ ...l, href: onHome ? l.hash : `/${l.hash}` }))

  useEffect(() => {
    let ticking = false

    const update = () => {
      ticking = false
      const y = window.scrollY
      setScrolled(y > 24)

      const doc = document.documentElement
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, y / maxScroll))})`
      }

      const marker = y + window.innerHeight * 0.32
      let current: string | null = null
      for (const link of SECTION_LINKS) {
        const section = document.getElementById(link.id)
        if (section && section.offsetTop <= marker) current = link.id
      }
      setActiveId(current)
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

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

  return (
    <header className={`site-header ${scrolled || menuOpen ? 'is-scrolled' : ''}`}>
      <div className="site-canvas header-inner">
        <Link href="/" className="brand-lockup" onClick={() => setMenuOpen(false)}>
          <span className="brand-logo-wrap">
            <Image src="/logo-montes.webp" alt="" width={64} height={64} priority className="brand-logo" />
          </span>
          <span className="brand-copy">
            <span className="brand-name">Montes</span>
            <span className="brand-sub">Sabor tradicional · Desde 2011</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {navLinks.map((link) => {
            const isActive = onHome && activeId === link.id
            return (
              <Link
                key={link.id}
                href={link.href}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="header-actions">
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-small header-cta"
          >
            <span>Cómo llegar</span>
          </a>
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

      <span ref={progressRef} className="header-scroll-progress" aria-hidden="true" />

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navegación móvil"
            className="mobile-nav"
            initial={reducedMotion ? false : { opacity: 1, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="site-canvas mobile-nav-inner">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  className={`mobile-nav-link ${activeId === link.id ? 'is-active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/catering" className="mobile-nav-link mobile-nav-catering-link" onClick={() => setMenuOpen(false)}>
                Catálogo de catering y encargos
              </Link>
              <div className="mobile-nav-meta">
                <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="mobile-nav-address">
                  C/ Postas, 2 · San Agustín del Guadalix
                </a>
                <span>Mar–Dom · 07:00–14:00 · Lunes cerrado</span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
