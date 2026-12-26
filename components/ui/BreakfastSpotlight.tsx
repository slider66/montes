'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { CtaLink } from './CtaLink'
import { ArrowUpRightIcon, ClockIcon, InstagramIcon, PinIcon, WhatsAppIcon } from './Icons'
import { GOOGLE_MAPS_URL, INSTAGRAM_URL, whatsappUrl } from '@/lib/contacto'

const BREAKFAST_GROUPS = [
  {
    title: 'Café recién servido',
    items: ['Café solo', 'Cortado', 'Café con leche', 'Cappuccino', 'Descafeinado'],
  },
  {
    title: 'Pan y tostadas',
    items: ['Tostada con mantequilla', 'Tostada con tomate', 'Bocadillo'],
  },
  {
    title: 'Bollería y zumo',
    items: ['Croissant', 'Napolitana', 'Palmera', 'Donut', 'Magdalena', 'Zumo de naranja natural'],
  },
]

const BREAKFAST_WA_URL = whatsappUrl(
  'Hola Montes, quiero encargar desayunos o bocadillos para recoger en el local. ¿Me confirmáis hora y disponibilidad?'
)

export function BreakfastSpotlight() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="desayunos" className="section-block breakfast-section" aria-labelledby="breakfast-heading">
      <div className="site-canvas">
        <div className="section-heading-grid">
          <div className="col-span-full lg:col-start-1 lg:col-span-8">
            <h2 id="breakfast-heading">Los desayunos de barra, <em>como manda el día.</em></h2>
          </div>
          <div className="col-span-full lg:col-start-9 lg:col-span-4 section-heading-side">
            <p>Lo que más nos pide la mañana: café recién hecho, tostada caliente y bollería, tomados con calma en nuestra mesa o para llevar.</p>
          </div>
        </div>

        <div className="breakfast-grid">
          <div className="breakfast-gallery">
            <motion.figure
              className="breakfast-figure breakfast-figure-main"
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="breakfast-image-wrap">
                <Image
                  src="/carta/bolleria.webp"
                  alt="Plato de bollería dorada recién servida —croissant hojaldrado y dos piezas rellenas espolvoreadas con azúcar y almendra— junto a un vaso de café con leche humeante sobre madera."
                  fill
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="breakfast-image"
                />
              </div>
              <figcaption>Bollería dorada, café recién servido y desayunos de barra para empezar la mañana.</figcaption>
            </motion.figure>
          </div>

          <div className="breakfast-content">
            <p className="breakfast-lead">
              Abrimos a las <strong>07:00</strong> de martes a domingo. Tienes café en barra, tostadas de pan con tomate o mantequilla, bocadillos y bollería de desayuno. Los precios son los de la carta de barra del local.
            </p>

            <div className="breakfast-groups">
              {BREAKFAST_GROUPS.map((group) => (
                <div key={group.title} className="breakfast-group">
                  <h3>{group.title}</h3>
                  <ul className="breakfast-chip-list">
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <div className="breakfast-info-card">
              <div className="breakfast-info-row">
                <ClockIcon width={20} height={20} aria-hidden="true" />
                <div>
                  <strong>Mar–Dom · 07:00 – 14:00</strong>
                  <span>Lunes de descanso · desayunos también para llevar</span>
                </div>
              </div>
              <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="breakfast-info-row breakfast-address-link">
                <PinIcon width={20} height={20} aria-hidden="true" />
                <div>
                  <strong>C/ Postas, 2 · San Agustín del Guadalix</strong>
                  <span>Abrir ubicación en Google Maps <ArrowUpRightIcon width={13} height={13} aria-hidden="true" /></span>
                </div>
              </a>
            </div>

            <div className="breakfast-cta-row">
              <CtaLink href={GOOGLE_MAPS_URL} external size="large" arrow="up">
                Cómo llegar para desayunar
              </CtaLink>
              <a href={BREAKFAST_WA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-large">
                <WhatsAppIcon width={18} height={18} aria-hidden="true" />
                <span>Pedir para llevar</span>
              </a>
            </div>

            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="breakfast-instagram-link">
              <InstagramIcon width={18} height={18} aria-hidden="true" />
              <span>Mira el día a día de la barra en @cafeytortillamontes</span>
              <ArrowUpRightIcon width={16} height={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
