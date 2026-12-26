'use client'

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type UIEvent } from 'react'
import { CtaLink } from './CtaLink'
import { ArrowRightIcon, ArrowUpRightIcon, PauseIcon, PlayIcon, StarRating } from './Icons'

const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/place/CAF%C3%89+Y+TORTILLA+MONTES/@40.6779209,-3.616233,17z/data=!4m8!3m7!1s0xd43d197e8f5f68f:0x48b5f64482687d4b!8m2!3d40.6779209!4d-3.616233!9m1!1b1!16s%2Fg%2F11gr63kts5'
const RESTAURANT_GURU_URL = 'https://es.restaurantguru.com/Cafeteria-Panaderia-Montes-San-Agustin-del-Guadalix'

const AUTO_SPEED_PX_PER_SECOND = 32
const RESUME_DELAY_MS = 4500

interface ReviewItem {
  quote: string
  author: string
  source: 'Google' | 'Restaurant Guru'
  detail: string
  rating?: number
  href: string
}

const REVIEWS: ReviewItem[] = [
  {
    quote: 'En mis eventos familiares no faltan nunca sus tortillas. La atención de Elena y Andrés es muy cercana y agradable.',
    author: 'Joaquín Curretti González',
    source: 'Google',
    detail: 'Cliente habitual de Montes',
    rating: 5,
    href: GOOGLE_REVIEWS_URL,
  },
  {
    quote: 'Grandiosas tortillas, muy buenas! Lo recomiendo sin dudarlo!!!',
    author: 'Rebeca Blanco',
    source: 'Google',
    detail: 'Reseña publicada en Google',
    rating: 5,
    href: GOOGLE_REVIEWS_URL,
  },
  {
    quote: 'De lo mejor en San Agustín del Guadalix, atención excelente.',
    author: 'Fernando Gordo López',
    source: 'Restaurant Guru',
    detail: 'Opinión publicada en su ficha pública',
    rating: 5,
    href: RESTAURANT_GURU_URL,
  },
  {
    quote: 'La mejor tortilla de Madrid se encuentra aquí. El sitio es muy acogedor y familiar y su personal de 10.',
    author: 'Cliente de Montes',
    source: 'Restaurant Guru',
    detail: 'Fragmento destacado en la ficha pública',
    href: RESTAURANT_GURU_URL,
  },
  {
    quote: 'Tortillas de patatas increíbles.',
    author: 'Cliente de Montes',
    source: 'Restaurant Guru',
    detail: 'Plato destacado en la ficha pública',
    href: RESTAURANT_GURU_URL,
  },
  {
    quote: 'Muy buena la tortilla y el café.',
    author: 'Cliente de Montes',
    source: 'Restaurant Guru',
    detail: 'Opinión recogida en la ficha pública',
    href: RESTAURANT_GURU_URL,
  },
]

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <>
      <div className="review-card-top">
        <span className="review-source">{review.source}</span>
        {review.rating && <StarRating rating={review.rating} size={14} />}
      </div>
      <blockquote>«{review.quote}»</blockquote>
      <div className="review-author-row">
        <div>
          <p className="review-author">{review.author}</p>
          <p className="review-detail">{review.detail}</p>
        </div>
        <ArrowUpRightIcon width={20} height={20} className="review-arrow" />
      </div>
    </>
  )
}

export function ReviewsMarquee() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const pausedRef = useRef(false)
  const reducedMotionRef = useRef(false)
  const holdUntilRef = useRef(0)
  const focusInsideRef = useRef(false)
  const keyboardNavRef = useRef(false)
  const animFrameRef = useRef<number | null>(null)
  const dragRef = useRef({ active: false, dragging: false, lastX: 0, startX: 0, pointerId: -1 })
  const suppressClickRef = useRef(false)

  pausedRef.current = paused
  reducedMotionRef.current = reducedMotion

  const holdAutoScroll = (ms = RESUME_DELAY_MS) => {
    holdUntilRef.current = performance.now() + ms
  }

  const normalizeScroll = (el: HTMLDivElement) => {
    const groupWidth = groupRef.current?.offsetWidth ?? 0
    if (!groupWidth) return
    const min = groupWidth
    const max = groupWidth * 2
    if (el.scrollLeft >= max) {
      el.scrollLeft -= groupWidth
    } else if (el.scrollLeft < min) {
      el.scrollLeft += groupWidth
    }
  }

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setReducedMotion(media.matches)
    syncMotion()
    media.addEventListener('change', syncMotion)

    const setupRaf = requestAnimationFrame(() => {
      const groupWidth = groupRef.current?.offsetWidth ?? 0
      if (groupWidth) el.scrollLeft = groupWidth
      holdUntilRef.current = performance.now() + 800
    })

    const resizeObserver = new ResizeObserver(() => {
      normalizeScroll(el)
    })
    resizeObserver.observe(el)
    if (groupRef.current) resizeObserver.observe(groupRef.current)

    let lastTime = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      if (
        !pausedRef.current &&
        !reducedMotionRef.current &&
        !dragRef.current.active &&
        !focusInsideRef.current &&
        !document.hidden &&
        now >= holdUntilRef.current &&
        animFrameRef.current === null
      ) {
        el.scrollLeft += AUTO_SPEED_PX_PER_SECOND * dt
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      media.removeEventListener('change', syncMotion)
      cancelAnimationFrame(setupRaf)
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    if (animFrameRef.current !== null) return
    normalizeScroll(event.currentTarget)
  }

  const scrollByCards = (direction: -1 | 1) => {
    const el = scrollerRef.current
    const group = groupRef.current
    if (!el || !group) return

    if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current)

    const card = group.querySelector('.review-card')
    const cardWidth = card ? card.getBoundingClientRect().width + 24 : 504
    const start = el.scrollLeft
    const target = start + direction * cardWidth
    const duration = reducedMotionRef.current ? 0 : 550
    holdUntilRef.current = performance.now() + RESUME_DELAY_MS

    if (duration === 0) {
      el.scrollLeft = target
      normalizeScroll(el)
      return
    }

    const t0 = performance.now()
    const step = (now: number) => {
      const progress = Math.min((now - t0) / duration, 1)
      const eased = progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2
      el.scrollLeft = start + (target - start) * eased
      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(step)
      } else {
        animFrameRef.current = null
        normalizeScroll(el)
        holdUntilRef.current = performance.now() + RESUME_DELAY_MS
      }
    }
    animFrameRef.current = requestAnimationFrame(step)
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    holdAutoScroll()

    if (event.pointerType !== 'mouse') return
    const el = scrollerRef.current
    if (!el) return

    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current)
      animFrameRef.current = null
    }

    dragRef.current = { active: true, dragging: false, lastX: event.clientX, startX: event.clientX, pointerId: event.pointerId }
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag.active) return
    const el = scrollerRef.current
    if (!el) return

    if (!drag.dragging && Math.abs(event.clientX - drag.startX) > 6) {
      drag.dragging = true
      suppressClickRef.current = true
      el.setPointerCapture(event.pointerId)
      el.classList.add('is-dragging')
    }

    if (drag.dragging) {
      holdAutoScroll()
      el.scrollLeft += drag.lastX - event.clientX
      drag.lastX = event.clientX
    }
  }

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current
    const drag = dragRef.current
    if (!drag.active) return
    if (drag.dragging && el) {
      if (el.hasPointerCapture(drag.pointerId)) el.releasePointerCapture(drag.pointerId)
      el.classList.remove('is-dragging')
    }
    dragRef.current = { active: false, dragging: false, lastX: 0, startX: 0, pointerId: -1 }
    holdAutoScroll()
  }

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      event.preventDefault()
      event.stopPropagation()
      suppressClickRef.current = false
    }
  }

  return (
    <section id="opiniones" className="reviews-section" aria-labelledby="reviews-heading">
      <div className="site-canvas section-block reviews-header-pad">
        <div className="section-heading-grid">
          <div className="col-span-full lg:col-start-1 lg:col-span-8">
            <h2 id="reviews-heading">Lo que pasa cuando <em>vuelven a por otra.</em></h2>
          </div>
          <div className="col-span-full lg:col-start-9 lg:col-span-4 reviews-summary">
            <div className="reviews-score-line">
              <span className="reviews-big-score">4,8</span>
              <div>
                <StarRating rating={4.8} size={18} />
                <p>Más de 300 reseñas en Google</p>
              </div>
            </div>
            <div className="reviews-summary-actions">
              <CtaLink href={GOOGLE_REVIEWS_URL} external variant="secondary" size="small" arrow="up">
                Ver reseñas en Google
              </CtaLink>
            </div>
          </div>
        </div>
      </div>

      <div className="site-canvas reviews-controls-bar">
        <p className="reviews-interaction-hint">Avanzan despacio: arrastra, desliza o usa las flechas para elegir la que quieras.</p>
        <div className="reviews-controls">
          <button type="button" className="btn btn-secondary btn-small review-nav-btn" onClick={() => scrollByCards(-1)}>
            <ArrowRightIcon width={16} height={16} style={{ transform: 'rotate(180deg)' }} aria-hidden="true" />
            <span className="review-nav-label">Anteriores</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-small"
            aria-pressed={paused}
            onClick={() => {
              holdAutoScroll(150)
              setPaused((value) => !value)
            }}
          >
            {paused ? <PlayIcon width={15} height={15} aria-hidden="true" /> : <PauseIcon width={15} height={15} aria-hidden="true" />}
            <span>{paused ? 'Reanudar reseñas' : 'Pausar reseñas'}</span>
          </button>
          <button type="button" className="btn btn-secondary btn-small review-nav-btn" onClick={() => scrollByCards(1)}>
            <span className="review-nav-label">Siguientes</span>
            <ArrowRightIcon width={16} height={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="reviews-marquee"
        role="region"
        aria-roledescription="carrusel"
        aria-label="Opiniones de clientes. Desliza horizontalmente o usa las flechas para explorarlas."
        tabIndex={0}
        onScroll={handleScroll}
        onPointerDown={(event) => {
          keyboardNavRef.current = false
          focusInsideRef.current = false
          handlePointerDown(event)
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onWheel={() => holdAutoScroll()}
        onTouchStart={() => holdAutoScroll(8000)}
        onTouchMove={() => holdAutoScroll(8000)}
        onTouchEnd={() => holdAutoScroll()}
        onClickCapture={handleClickCapture}
        onFocus={() => { focusInsideRef.current = keyboardNavRef.current }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            focusInsideRef.current = false
            holdAutoScroll()
          }
        }}
        onKeyDown={(event) => {
          keyboardNavRef.current = true
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') holdAutoScroll()
        }}
      >
        <div className="reviews-track">
          {[0, 1, 2].map((groupIndex) =>
            groupIndex === 1 ? (
              <div key={groupIndex} ref={groupRef} className="reviews-group">
                {REVIEWS.map((review, index) => (
                  <a key={`${review.author}-${index}`} href={review.href} target="_blank" rel="noopener noreferrer" className="review-card" draggable={false}>
                    <ReviewCard review={review} />
                  </a>
                ))}
              </div>
            ) : (
              <div key={groupIndex} className="reviews-group" aria-hidden="true">
                {REVIEWS.map((review, index) => (
                  <div key={`clone-${groupIndex}-${index}`} className="review-card review-card-static">
                    <ReviewCard review={review} />
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </div>
      <p className="site-canvas reviews-source-note">Opiniones literales recogidas de perfiles públicos de Café &amp; Tortilla Montes; en algunos fragmentos se ha recortado el texto sin alterar su sentido.</p>
    </section>
  )
}
