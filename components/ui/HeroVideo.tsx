'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CtaLink } from './CtaLink'
import { PauseIcon, PinIcon, PlayIcon, StarRating } from './Icons'

const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/place/CAF%C3%89+Y+TORTILLA+MONTES/@40.6779209,-3.616233,17z/data=!4m8!3m7!1s0xd43d197e8f5f68f:0x48b5f64482687d4b!8m2!3d40.6779209!4d-3.616233!9m1!1b1!16s%2Fg%2F11gr63kts5'
const WHATSAPP_URL = 'https://wa.me/34633771163?text=Hola%20Montes%2C%20quiero%20encargar%20una%20tortilla.'

interface HeroVideoProps {
  estado: { abierto: boolean; mensaje: string }
  encargosActivo: boolean
}

export function HeroVideo({ estado, encargosActivo }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const [playing, setPlaying] = useState(true)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (reducedMotion) {
      video.pause()
      setPlaying(false)
    } else {
      video.play().catch(() => setPlaying(false))
    }
  }, [reducedMotion])

  const toggleVideo = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  return (
    <section ref={sectionRef} className="hero-section" aria-labelledby="hero-heading">
      <motion.div className="hero-media" style={reducedMotion ? undefined : { y: videoY }}>
        <video
          ref={videoRef}
          className="hero-video"
          poster="/video/cafe-vertido-poster.webp"
          autoPlay={!reducedMotion}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Vídeo en primer plano de dos caños de cafetera espresso sirviendo café recién hecho en una taza"
          aria-describedby="hero-video-description"
        >
          <source src="/video/cafe-vertido.webm" type="video/webm" />
          <source src="/video/cafe-vertido.mp4" type="video/mp4" />
        </video>
      </motion.div>
      <div className="hero-shade" aria-hidden="true" />
      <p id="hero-video-description" className="sr-only">
        Un primer plano cálido y oscuro muestra el café espresso saliendo de los dos conductos de una cafetera metálica y llenando una taza de cerámica blanca. Puede pausarse con el botón situado al pie de la sección.
      </p>

      <div className="site-canvas hero-inner">
        <div className="hero-content">
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 1, y: 28, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            Tu tortilla jugosa, <em>lista al llegar.</em>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 1, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
          >
            Tortillas artesanales hechas cada mañana en San Agustín del Guadalix, con café recién servido y el punto exacto de huevo y patata. Encarga la tuya y recógela sin esperar.
          </motion.p>

          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 1, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <CtaLink href={encargosActivo ? '/encargo' : WHATSAPP_URL} external={!encargosActivo} size="large">
              Encargar mi tortilla
            </CtaLink>
            <Link href="#carta" className="hero-text-link">
              Ver carta y precios
            </Link>
          </motion.div>

          <motion.div
            className="hero-proof"
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          >
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="rating-link">
              <span className="rating-number">4,8</span>
              <span className="rating-details">
                <StarRating rating={4.8} size={16} />
                <span className="rating-caption">Más de 300 reseñas en Google</span>
              </span>
            </a>
            <span className="proof-divider" aria-hidden="true" />
            <div className="hero-open-status">
              <span className={`status-dot ${estado.abierto ? 'is-open' : ''}`} aria-hidden="true" />
              <span>{estado.abierto ? 'Abierto ahora · hasta las 14:00' : 'Recogida de 07:00 a 14:00 · todos los días'}</span>
            </div>
          </motion.div>
        </div>

        <div className="hero-bottom-bar">
          <Link href="#horario" className="hero-address-chip">
            <PinIcon width={20} height={20} />
            <span>C/ Postas, 2 · San Agustín del Guadalix</span>
          </Link>
          <button type="button" className="video-control" onClick={toggleVideo} aria-pressed={!playing} aria-label={playing ? 'Pausar vídeo de café' : 'Reproducir vídeo de café'}>
            {playing ? <PauseIcon width={16} height={16} /> : <PlayIcon width={16} height={16} />}
            <span>{playing ? 'Pausar vídeo' : 'Reproducir vídeo'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
