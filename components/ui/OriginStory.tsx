'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { CtaLink } from './CtaLink'
import { InstagramIcon } from './Icons'
import { INSTAGRAM_URL, whatsappUrl } from '@/lib/contacto'

const CHAPTERS = [
  {
    step: 'Cafetería',
    title: 'A las siete ya huele a café en la barra.',
    body: 'En nuestro Instagram nos definimos en cuatro palabras: cafetería, tortillería, panadería y catering. Todo empieza de madrugada, desde las 07:00 de martes a domingo, con el café recién servido, las tostadas y la bollería para quienes empiezan el día con nosotros.',
    image: '/carta/cafe.webp',
    alt: 'Taza blanca de café con leche con un corazón de arte latte sobre una mesa rústica de madera de tonos cálidos.',
    caption: 'Café recién servido: la primera parada de cada mañana en Montes.',
    facts: ['Mar–Dom desde las 07:00', 'Desayunos en barra o para llevar'],
  },
  {
    step: 'Tortillería',
    title: 'La tortilla que pone nombre al pueblo.',
    body: 'Desde 2011 hacemos tortillas artesanales de patata para tomar en el local o para llevar: medianas de 6 huevos y grandes de 12, clásicas con o sin cebolla y rellenas de jamón york y queso, cebolla caramelizada, chorizo o morcilla. En las reseñas la gente destaca la receta casera y la atención cercana de Elena y Andrés.',
    image: '/tortillas/clasica-abierta.webp',
    alt: 'Tortilla de patata dorada abierta en cuartos sobre tabla de madera oscura, con interior jugoso y luminoso.',
    caption: 'Nuestra tortilla artesanal, hecha cada día en C/ Postas, 2.',
    facts: ['6 y 12 huevos', 'Receta casera · Trato de barrio'],
  },
  {
    step: 'Panadería',
    title: 'Buen pan para tostadas, bocadillos y torrijas.',
    body: 'El pan también tiene su sitio en casa: lo usamos en las tostadas del desayuno, en los bocadillos para llevar y en los clásicos de la casa. Cuando llega la Semana Santa, ese mismo oficio continúa en nuestras torrijas de brioche doradas en aceite de oliva.',
    image: '/carta/pan.webp',
    alt: 'Dos barras de pan de corteza dorada y miga tierna dispuestas sobre una tabla de madera junto a un cuenco pequeño de sal.',
    caption: 'Pan de barra para tostadas y bocadillos de cada día.',
    facts: ['Tostadas y bocadillos', 'Torrijas de Semana Santa'],
  },
]

const CATERING_WA = whatsappUrl(
  'Hola Montes, quiero pedir presupuesto de catering para un evento. Me gustaría contaros fecha, número de personas y qué tenéis disponible.'
)

export function OriginStory() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="origen" className="section-block origin-section" aria-labelledby="origin-heading">
      <div className="site-canvas">
        <div className="section-heading-grid origin-heading-block">
          <div className="col-span-full lg:col-start-1 lg:col-span-8">
            <h2 id="origin-heading">Cafetería, tortillería, panadería <em>y catering.</em></h2>
          </div>
          <div className="col-span-full lg:col-start-9 lg:col-span-4 section-heading-side">
            <p>Así nos contamos en nuestras redes: cuatro oficios bajo un mismo techo en San Agustín del Guadalix desde 2011. <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-accent-link">Ver Instagram <span aria-hidden="true">↗</span></a></p>
          </div>
        </div>

        <div className="origin-rows">
          {CHAPTERS.map((chapter, index) => {
            const reverse = index % 2 === 1
            return (
              <article key={chapter.title} className="origin-row">
                <motion.figure
                  className={`origin-figure ${reverse ? 'origin-image-right' : ''}`}
                  initial={reducedMotion ? false : { clipPath: 'inset(12% 0% 12% 0%)' }}
                  whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  viewport={{ once: true, margin: '-12%' }}
                  transition={{ duration: reducedMotion ? 0 : 0.95, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="origin-image-wrap">
                    <Image src={chapter.image} alt={chapter.alt} fill sizes="(max-width: 1024px) 100vw, 52vw" className="origin-image" />
                    <span className="origin-image-step">{chapter.step}</span>
                  </div>
                  <figcaption>{chapter.caption}</figcaption>
                </motion.figure>

                <motion.div
                  className={`origin-copy ${reverse ? 'origin-copy-left' : ''}`}
                  initial={reducedMotion ? false : { y: 24 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: '-12%' }}
                  transition={{ duration: reducedMotion ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3>{chapter.title}</h3>
                  <p className="origin-body">{chapter.body}</p>
                  <div className="origin-facts">
                    {chapter.facts.map((fact) => <span key={fact}>{fact}</span>)}
                  </div>
                </motion.div>
              </article>
            )
          })}
        </div>

        <div className="brand-credo-band catering-band">
          <div className="credo-quote">
            <span className="catering-pillar-label">Catering · Nuestro cuarto oficio</span>
            <p>Cuando hay evento, que no falte tortilla.</p>
            <p className="catering-subcopy">Preparamos encargos de catering para celebraciones y reuniones con nuestras tortillas artesanales y croquetas caseras. Cuéntanos la fecha, el número de personas y qué tienes en mente: te respondemos por WhatsApp sin compromiso.</p>
            <div className="catering-tags">
              <span>Eventos familiares</span>
              <span>Reuniones y celebraciones</span>
              <span>Cantidades grandes</span>
            </div>
          </div>
          <div className="credo-catering">
            <p className="credo-catering-title">Pide presupuesto sin formularios</p>
            <p>Envíanos un WhatsApp directo o escríbenos a Instagram. Para grupos y fechas señaladas, cuanto antes nos avises mejor: recomendamos al menos 48 horas de antelación.</p>
            <CtaLink href={CATERING_WA} external variant="primary" className="catering-cta-btn">
              Pedir presupuesto
            </CtaLink>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="catering-ig-link">
              <InstagramIcon width={18} height={18} aria-hidden="true" />
              <span>Ver preparaciones y eventos en Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
