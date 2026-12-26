'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CloseIcon } from './Icons'

const GA_ID = 'G-KK5L75K446'
const COOKIE_NAME = 'montes_cookie_consent'
const STORAGE_KEY = COOKIE_NAME
const MAX_AGE_SECONDS = 60 * 60 * 24 * 180

type ConsentValue = 'accepted' | 'rejected'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    __gaLoaded?: boolean
  }
}

function readConsent(): ConsentValue | null {
  try {
    const match = document.cookie.split('; ').find((row) => row.startsWith(`${COOKIE_NAME}=`))
    const raw = match ? decodeURIComponent(match.split('=')[1]) : window.localStorage.getItem(STORAGE_KEY)
    return raw === 'accepted' || raw === 'rejected' ? raw : null
  } catch {
    return null
  }
}

function persistConsent(value: ConsentValue) {
  try {
    document.cookie = `${COOKIE_NAME}=${value}; max-age=${MAX_AGE_SECONDS}; path=/; SameSite=Lax`
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Navegadores con cookies/almacenamiento bloqueados: la elección se mantiene en esta sesión
  }
}

function clearGaCookies() {
  if (typeof document === 'undefined') return
  const hostname = window.location.hostname
  const domains = ['', hostname, `.${hostname}`, `.${hostname.replace(/^www\./, '')}`]
  document.cookie.split('; ').forEach((row) => {
    const name = row.split('=')[0]
    if (name.startsWith('_ga')) {
      domains.forEach((domain) => {
        document.cookie = `${name}=; max-age=0; path=/; ${domain ? `domain=${domain}; ` : ''}`
      })
    }
  })
}

function applyGoogleConsent(granted: boolean) {
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer!.push(args)
    }
  }

  if (granted) {
    window.gtag('consent', 'update', { analytics_storage: 'granted' })
    if (!window.__gaLoaded) {
      window.__gaLoaded = true
      const script = document.createElement('script')
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
      script.crossOrigin = 'anonymous'
      document.head.appendChild(script)
      window.gtag('js', new Date())
      window.gtag('config', GA_ID, { anonymize_ip: true })
    }
  } else {
    window.gtag('consent', 'update', { analytics_storage: 'denied' })
    if (window.__gaLoaded) clearGaCookies()
  }
}

export function CookieSettingsTrigger({ label, className = '' }: { label: string; className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent('montes:open-cookie-settings'))}
    >
      {label}
    </button>
  )
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)
  const reducedMotion = useReducedMotion()
  const bannerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    const stored = readConsent()
    if (stored === 'accepted') {
      applyGoogleConsent(true)
    } else if (!stored) {
      setVisible(true)
    }

    const openSettings = () => {
      setVisible(true)
      requestAnimationFrame(() => bannerRef.current?.focus({ preventScroll: true }))
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && visible) {
        try {
          window.sessionStorage.setItem(STORAGE_KEY, 'closed')
        } catch {
          // Ignorar
        }
        setVisible(false)
      }
    }

    window.addEventListener('montes:open-cookie-settings', openSettings)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('montes:open-cookie-settings', openSettings)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [visible])

  const decide = useCallback((value: ConsentValue) => {
    persistConsent(value)
    applyGoogleConsent(value === 'accepted')
    setVisible(false)
  }, [])

  const dismissSession = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, 'closed')
    } catch {
      // Ignorar
    }
    applyGoogleConsent(false)
    setVisible(false)
  }

  if (!mounted) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={bannerRef}
          className="cookie-microbanner"
          role="region"
          aria-label="Aviso de cookies y Google Analytics"
          tabIndex={-1}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cookie-microbanner-top">
            <p className="cookie-title">Cookies de medición</p>
            <button type="button" className="cookie-close-btn" onClick={dismissSession} aria-label="Cerrar aviso sin aceptar Google Analytics">
              <CloseIcon width={16} height={16} aria-hidden="true" />
            </button>
          </div>
          <p className="cookie-copy">
            Usamos <strong>Google Analytics</strong> para entender qué partes de la web interesan. Solo se activa si aceptas; si rechazas, no se instala ninguna cookie de analítica.
          </p>
          <div className="cookie-actions">
            <button type="button" className="btn btn-primary btn-small cookie-btn" onClick={() => decide('accepted')}>
              <span>Aceptar</span>
            </button>
            <button type="button" className="btn btn-secondary btn-small cookie-btn" onClick={() => decide('rejected')}>
              <span>Rechazar</span>
            </button>
            <Link href="/legal#cookies" className="cookie-policy-link">
              Más info
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
