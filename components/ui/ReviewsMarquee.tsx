'use client'

import { useState } from 'react'
import { CtaLink } from './CtaLink'
import { ArrowUpRightIcon, StarRating } from './Icons'

const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/place/CAF%C3%89+Y+TORTILLA+MONTES/@40.6779209,-3.616233,17z/data=!4m8!3m7!1s0xd43d197e8f5f68f:0x48b5f64482687d4b!8m2!3d40.6779209!4d-3.616233!9m1!1b1!16s%2Fg%2F11gr63kts5'
const RESTAURANT_GURU_URL = 'https://es.restaurantguru.com/Cafeteria-Panaderia-Montes-San-Agustin-del-Guadalix'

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
  const [paused, setPaused] = useState(false)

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
              <button type="button" className="btn btn-secondary btn-small" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
                <span>{paused ? 'Reanudar reseñas' : 'Pausar reseñas'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="reviews-marquee" aria-label="Carrusel continuo de opiniones reales de clientes. Pausa al pasar el cursor o enfocar una tarjeta.">
        <div className={`reviews-track ${paused ? 'is-paused' : ''}`}>
          <div className="reviews-group">
            {REVIEWS.map((review, index) => (
              <a key={`${review.author}-${index}`} href={review.href} target="_blank" rel="noopener noreferrer" className="review-card">
                <ReviewCard review={review} />
              </a>
            ))}
          </div>
          <div className="reviews-group" aria-hidden="true">
            {REVIEWS.map((review, index) => (
              <div key={`duplicate-${review.author}-${index}`} className="review-card review-card-static">
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="site-canvas reviews-source-note">Opiniones literales recogidas de perfiles públicos de Café &amp; Tortilla Montes; en algunos fragmentos se ha recortado el texto sin alterar su sentido.</p>
    </section>
  )
}
