'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { CtaLink } from './CtaLink'

const CHAPTERS = [
  {
    step: 'Primero · La planta',
    title: 'El grano empieza siendo una cereza.',
    body: 'Antes de llegar al molinillo, el café crece dentro de una pequeña cereza en el cafeto. Las cerezas maduras se recogen, se despulpan y se secan hasta obtener el grano verde. De ese trabajo inicial depende la dulzura y la limpieza de sabor de lo que después llega a la taza.',
    image: '/origin/cereza-cafe.webp',
    alt: 'Rama de cafeto cargada de cerezas de café rojas y aún verdes iluminadas por el sol de la mañana entre hojas tropicales.',
    caption: 'Fotografía ilustrativa del cultivo y la cereza de café (Pexels).',
    facts: ['Fruto maduro y selección', 'Despulpado y secado'],
  },
  {
    step: 'Después · El tueste',
    title: 'El calor despierta el color y el aroma.',
    body: 'Al tostar, el grano verde cambia de color, se desarrolla y concentra los aromas que reconocemos al abrir una bolsa de café. El tiempo y la temperatura marcan el equilibrio entre cuerpo, tostado y amargor. La molienda y la extracción terminan ese recorrido en cada espresso que se sirve en la barra.',
    image: '/origin/granos-cafe.webp',
    alt: 'Primer plano de granos de café tostados de color marrón oscuro y brillo natural llenando el encuadre.',
    caption: 'Fotografía de referencia de granos de café tostado (Unsplash).',
    facts: ['Cuerpo y aroma en taza', 'Molienda y extracción espresso'],
  },
  {
    step: 'Al final · Nuestra barra',
    title: 'Desde 2011, café y tortilla en la misma mesa.',
    body: 'En Montes ese ritual de cada mañana tiene una compañera inseparable: la tortilla de patata artesanal. Jugosa por dentro y dorada por fuera, hecha con receta casera en San Agustín del Guadalix. Café recién servido, un corte generoso y el trato cercano de siempre.',
    image: '/tortillas/clasica-abierta.webp',
    alt: 'Tortilla artesanal de patata con corteza dorada sobre tabla rústica de madera, con un cuarto separado y el centro tierno visible.',
    caption: 'Tortilla artesanal de patata, nuestra especialidad en Café & Tortilla Montes.',
    facts: ['Desde 2011 en Montes', 'Hecha cada día'],
  },
]

export function OriginStory() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="origen" className="section-block origin-section" aria-labelledby="origin-heading">
      <div className="site-canvas">
        <div className="section-heading-grid origin-heading-block">
          <div className="col-span-full lg:col-start-1 lg:col-span-8">
            <h2 id="origin-heading">Del origen del grano a <em>nuestra barra.</em></h2>
          </div>
          <div className="col-span-full lg:col-start-9 lg:col-span-4 section-heading-side">
            <p>Un recorrido que empieza en un cafetal y acaba con una tortilla recién cortada en San Agustín del Guadalix.</p>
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
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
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
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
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

        <div className="brand-credo-band">
          <div className="credo-quote">
            <p>«No es una tortilla, es la nuestra.»</p>
            <span>Receta casera, ingredientes de calidad y oficio diario desde 2011.</span>
          </div>
          <div className="credo-catering">
            <p className="credo-catering-title">Catering en toda la Comunidad de Madrid</p>
            <p>Para eventos familiares, reuniones y celebraciones. Cuéntanos fecha y cantidades y preparamos tu encargo.</p>
            <CtaLink
              href="https://wa.me/34633771163?text=Hola%20Montes%2C%20quiero%20pedir%20presupuesto%20de%20catering."
              external
              variant="secondary"
              arrow="up"
            >
              Consultar catering
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}
