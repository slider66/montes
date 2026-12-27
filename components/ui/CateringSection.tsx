'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { whatsappUrl, GOOGLE_MAPS_URL } from '@/lib/contacto'

const CATERING_CARDS = [
  {
    title: 'Tortillas para compartir',
    text: 'Todas nuestras variedades —clásicas con o sin cebolla y rellenas— en formato grande de 12 huevos o varias unidades para mesas grandes.',
    meta: 'Desde 8,00 € la mediana · 14,50 € la grande',
    image: '/tortillas/jamon-queso.webp',
    alt: 'Tortilla rellena de jamón york y queso cortada en porciones sobre tabla de madera, lista para compartir.',
  },
  {
    title: 'Croquetas y picar casero',
    text: 'Croquetas de jamón hechas en casa, crujientes por fuera y cremosas por dentro. Combina raciones de 6 y 12 unidades según el grupo.',
    meta: '6 uds · 6,00 € / 12 uds · 12,00 €',
    image: '/carta/croquetas.webp',
    alt: 'Croquetas caseras doradas y empanizadas servidas en plato, con una partida mostrando el relleno cremoso.',
  },
  {
    title: 'Desayunos para reuniones',
    text: 'Café, tostadas, pan y bollería para reuniones de empresa, formaciones o mañanas de trabajo en San Agustín y alrededores.',
    meta: 'Presupuesto a medida según personas',
    image: '/carta/bolleria.webp',
    alt: 'Selección de bollería dorada junto a tazas de café con leche sobre mesa de madera oscura.',
  },
]

const CATERING_WA_URL = whatsappUrl(
  'Hola Montes, quiero pedir presupuesto de catering / encargo a domicilio. Os cuento fecha, número de personas y zona de entrega.'
)

export function CateringSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="catering" className="section-block catering-section" aria-labelledby="catering-heading">
      <div className="site-canvas">
        <div className="section-heading-grid">
          <div className="col-span-full lg:col-start-1 lg:col-span-8">
            <h2 id="catering-heading">Catering y encargos <em>para tus momentos.</em></h2>
          </div>
          <div className="col-span-full lg:col-start-9 lg:col-span-4 section-heading-side">
            <p>
              Celebraciones, reuniones, comuniones o desayunos de empresa: preparamos nuestra tortilla y nuestras croquetas para llevar, entregar a domicilio o servir en tu evento.
            </p>
          </div>
        </div>

        <div className="catering-cards-grid">
          {CATERING_CARDS.map((card, index) => (
            <motion.article
              key={card.title}
              className="catering-card"
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8%' }}
              transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="catering-card-photo">
                <Image src={card.image} alt={card.alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw" className="catering-card-img" />
              </div>
              <div className="catering-card-body">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <span className="catering-card-meta">{card.meta}</span>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="catering-cta-panel">
          <div className="catering-cta-info">
            <h3>Monta tu encargo con precios de carta</h3>
            <p>
              Elige tortillas y croquetas en el catálogo, escoge si lo recoges en <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-accent-link">C/ Postas, 2</a>, envío a domicilio o evento y te confirmamos disponibilidad e importe final por WhatsApp.
            </p>
            <ul className="catering-facts-list" aria-label="Condiciones de catering y encargos">
              <li>Recomendamos 48 h de antelación</li>
              <li>Envíos a domicilio según zona</li>
              <li>Sin pasarela: confirmación por WhatsApp</li>
            </ul>
          </div>
          <div className="catering-cta-buttons">
            <Link href="/catering" className="btn btn-primary btn-large">
              <span>Ver catálogo y montar encargo</span>
            </Link>
            <a href={CATERING_WA_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-large">
              <span>Pedir presupuesto por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
