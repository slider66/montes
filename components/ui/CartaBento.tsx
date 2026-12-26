'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { Sabor } from '@/lib/types'
import { GOOGLE_MAPS_URL, whatsappUrl } from '@/lib/contacto'
import { WhatsAppIcon } from './Icons'

type Filter = 'todas' | 'tortillas' | 'picar' | 'desayuno'

interface PriceLine {
  label: string
  value: string
  waMessage?: string
}

interface MenuItem {
  id: string
  category: Filter
  title: string
  description: string
  image: string
  alt: string
  badge?: string
  prices: PriceLine[]
  meta: string
  actionLabel: string
  href: string
  external: boolean
  wide?: boolean
  lists?: Array<{ title: string; items: string[] }>
}

const IMAGE_ALTS: Record<string, string> = {
  'clasica-con': 'Tortilla clásica dorada abierta en cuartos sobre una tabla de madera oscura; destaca su interior jugoso de huevo y patata.',
  'clasica-sin': 'Tortilla artesanal de superficie tostada cortada en porciones sobre madera, con una miga tierna y luminosa de huevo y patata.',
  'jamon-queso': 'Tortilla rellena de jamón york en lonchas y queso fundido desbordando por el corte, servida sobre madera bajo una lámpara cálida.',
  'chorizo': 'Tortilla dorada cortada por la mitad con dados de chorizo y queso fundido en el centro, presentada sobre tabla de madera rústica.',
  'morcilla': 'Tortilla entera de corteza dorada con una porción retirada que muestra morcilla y láminas de patata sobre madera oscura.',
  'atun': 'Tortilla artesanal dorada servida sobre madera como imagen de referencia para la variedad de atún.',
  'cebolla-caramelizada': 'Tortilla artesanal de patata dorada abierta en cuartos sobre madera oscura, como imagen de referencia para la variedad rellena de cebolla caramelizada.',
  'torrijas': 'Rebanadas de torrijas caseras doradas con canela y azúcar dispuestas en un plato blanco.',
}

const FALLBACK_ALT = 'Tortilla artesanal dorada por fuera y jugosa por dentro, cortada en porciones sobre una tabla de madera.'

function resolveImage(sabor: Sabor) {
  if (!sabor.imagenUrl || sabor.imagenUrl.endsWith('/atun.webp')) return '/tortilla-hero.webp'
  return sabor.imagenUrl
}

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: 'todas', label: 'Toda la carta' },
  { id: 'tortillas', label: 'Tortillas' },
  { id: 'picar', label: 'Para picar' },
  { id: 'desayuno', label: 'Café y desayuno' },
]

const SPANS = ['span-7', 'span-5', 'span-4', 'span-4', 'span-4', 'span-7', 'span-5', 'span-12']
const SPANS_NINE = ['span-7', 'span-5', 'span-4', 'span-4', 'span-4', 'span-7', 'span-5', 'span-5', 'span-7']

interface CartaBentoProps {
  sabores: Sabor[]
}

export function CartaBento({ sabores }: CartaBentoProps) {
  const [filter, setFilter] = useState<Filter>('todas')
  const reducedMotion = useReducedMotion()

  const items: MenuItem[] = [
    ...sabores.map((sabor) => ({
      id: sabor.id,
      category: 'tortillas' as const,
      title: sabor.nombre,
      description: sabor.descripcion,
      image: resolveImage(sabor),
      alt: IMAGE_ALTS[sabor.id] ?? FALLBACK_ALT,
      badge: sabor.esTemporada ? 'Edición de Semana Santa' : undefined,
      prices: sabor.precioGrande
        ? [
            {
              label: 'Mediana · 6 huevos',
              value: `${sabor.precio.toFixed(2).replace('.', ',')} €`,
              waMessage: `Hola Montes, quiero encargar 1 tortilla ${sabor.nombre} mediana de 6 huevos (${sabor.precio.toFixed(2).replace('.', ',')} €) para recoger en el local, pagando al recoger. ¿Para qué día y hora me la dejáis?`,
            },
            {
              label: 'Grande · 12 huevos',
              value: `${sabor.precioGrande.toFixed(2).replace('.', ',')} €`,
              waMessage: `Hola Montes, quiero encargar 1 tortilla ${sabor.nombre} grande de 12 huevos (${sabor.precioGrande.toFixed(2).replace('.', ',')} €) para recoger en el local, pagando al recoger. ¿Para qué día y hora me la dejáis?`,
            },
          ]
        : [
            {
              label: 'Unidad',
              value: `${sabor.precio.toFixed(2).replace('.', ',')} €`,
              waMessage: `Hola Montes, quiero consultar disponibilidad de ${sabor.nombre} para recoger en el local.`,
            },
          ],
      meta: sabor.esTemporada ? 'Disponible solo en local' : 'Hecha cada día · Recogida en local',
      actionLabel: sabor.esTemporada ? 'Consultar disponibilidad' : 'Pedir por WhatsApp',
      href: whatsappUrl(
        sabor.esTemporada
          ? `Hola Montes, quiero consultar disponibilidad para ${sabor.nombre}.`
          : `Hola Montes, quiero encargar ${sabor.nombre} para recoger en el local. ¿Me decís tamaños disponibles y hora de recogida?`
      ),
      external: true,
    })),
    {
      id: 'croquetas',
      category: 'picar',
      title: 'Croquetas caseras de jamón',
      description: 'Elaboradas en casa, crujientes por fuera y cremosas por dentro. Ideales para compartir antes de la tortilla.',
      image: '/carta/croquetas.webp',
      alt: 'Croquetas caseras empanizadas en un plato de cerámica, una rota en dos para mostrar su interior cremoso con jamón, junto a una caña.',
      prices: [
        {
          label: '6 unidades',
          value: '6,00 €',
          waMessage: 'Hola Montes, quiero encargar 1 ración de 6 croquetas caseras de jamón (6,00 €) para recoger en el local, pagando al recoger. ¿Para qué día y hora?',
        },
        {
          label: '12 unidades',
          value: '12,00 €',
          waMessage: 'Hola Montes, quiero encargar 1 ración de 12 croquetas caseras de jamón (12,00 €) para recoger en el local, pagando al recoger. ¿Para qué día y hora?',
        },
      ],
      meta: 'Para llevar o tomar en el local',
      actionLabel: 'Pedir por WhatsApp',
      href: whatsappUrl('Hola Montes, quiero encargar croquetas caseras de jamón para recoger en el local.'),
      external: true,
    },
    {
      id: 'cafe',
      category: 'desayuno',
      title: 'Café recién servido',
      description: 'Café solo, cortado, café con leche, cappuccino o descafeinado. La compañía de cada mañana en Montes.',
      image: '/carta/cafe.webp',
      alt: 'Taza blanca de café con leche con arte latte en forma de corazón sobre una mesa rústica de madera maciza.',
      prices: [{ label: 'Tarifa en barra', value: 'Precio en local' }],
      meta: 'Café solo · Cortado · Con leche · Cappuccino · Descafeinado',
      actionLabel: 'Ver desayunos en barra',
      href: '#desayunos',
      external: false,
    },
    {
      id: 'desayunos-y-barra',
      category: 'desayuno',
      title: 'Desayunos, pan y bebidas',
      description: 'Bollería recién servida, tostadas, bocadillos y bebidas frías para completar la mañana.',
      image: '/carta/bolleria.webp',
      alt: 'Croissant y napolitanas de chocolate y crema espolvoreadas con azúcar en un plato artesanal junto a un vaso de café con leche.',
      prices: [{ label: 'Carta de barra', value: 'Precio en local' }],
      meta: 'Precios de bebidas y bollería disponibles en el local',
      actionLabel: 'Consultar por WhatsApp',
      href: whatsappUrl('Hola Montes, quiero consultar por desayunos, bollería o bocadillos para recoger en el local.'),
      external: true,
      wide: true,
      lists: [
        { title: 'Bollería', items: ['Croissant', 'Napolitana', 'Palmera', 'Donut', 'Magdalena'] },
        { title: 'Pan', items: ['Tostada con mantequilla', 'Tostada con tomate', 'Bocadillo'] },
        { title: 'Bebidas', items: ['Refresco', 'Cerveza', 'Zumo de naranja natural', 'Agua'] },
      ],
    },
  ]

  const visibleItems = filter === 'todas' ? items : items.filter((item) => item.category === filter)

  return (
    <section id="carta" className="section-block menu-section" aria-labelledby="menu-heading">
      <div className="site-canvas">
        <div className="section-heading-grid">
          <div className="col-span-full lg:col-start-1 lg:col-span-7">
            <h2 id="menu-heading">Una barra, <em>muchas formas</em> de pedir la tuya.</h2>
          </div>
          <div className="col-span-full lg:col-start-8 lg:col-span-5 section-heading-side">
            <p>
              Tortillas caseras de 6 y 12 huevos, croquetas de jamón y desayunos de siempre. Encarga por WhatsApp y pásate a recoger a <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-accent-link">C/ Postas, 2 <span aria-hidden="true">↗</span></a>.
            </p>
            <p className="order-channel-note">
              <strong>Sin formularios ni pago online:</strong> toca el tamaño que quieras y se abrirá WhatsApp con tu pedido ya escrito. Confirmamos la hora contigo y <strong>pagas en el local al recoger</strong>. Si lo prefieres, llámanos al <a href="tel:+34633771163">633 77 11 63</a> (mar–dom).
            </p>
          </div>
        </div>

        <div className="filter-bar" role="group" aria-label="Filtrar productos de la carta">
          {FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`filter-button ${filter === option.id ? 'is-active' : ''}`}
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
          <span className="filter-result-count" aria-live="polite">{visibleItems.length} {visibleItems.length === 1 ? 'propuesta' : 'propuestas'}</span>
        </div>

        <motion.div layout={!reducedMotion} className="menu-bento-grid">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => {
              const globalIndex = items.findIndex((entry) => entry.id === item.id)
              const spanClass = filter === 'todas'
                ? (items.length === 9 ? SPANS_NINE[globalIndex] : SPANS[globalIndex % SPANS.length])
                : visibleItems.length === 1 ? 'span-12' : 'span-6'
              const isWide = item.wide || (filter !== 'todas' && visibleItems.length === 1)

              return (
                <motion.article
                  key={item.id}
                  layout={!reducedMotion}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className={`menu-card ${spanClass} ${isWide ? 'menu-card-wide' : ''}`}
                >
                  <div className="menu-card-media">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes={isWide ? '(max-width: 768px) 100vw, 44vw' : spanClass === 'span-12' ? '(max-width: 768px) 100vw, 42vw' : '(max-width: 768px) 100vw, 50vw'}
                      className="menu-card-image"
                    />
                    {item.badge && <span className="menu-card-badge">{item.badge}</span>}
                  </div>

                  <div className="menu-card-body">
                    <div className="menu-card-main">
                      <h3>{item.title}</h3>
                      <p className="menu-card-description">{item.description}</p>

                      {item.lists && (
                        <div className="menu-wide-lists">
                          {item.lists.map((list) => (
                            <div key={list.title}>
                              <p className="menu-list-title">{list.title}</p>
                              <ul>
                                {list.items.map((entry) => <li key={entry}>{entry}</li>)}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="menu-card-purchase">
                      {item.prices.some((price) => price.waMessage) && (
                        <p className="price-tap-note">Toca un tamaño para encargarlo directo por WhatsApp</p>
                      )}
                      <div className="menu-price-list">
                        {item.prices.map((price) =>
                          price.waMessage ? (
                            <a
                              key={price.label}
                              href={whatsappUrl(price.waMessage)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="menu-price-line"
                            >
                              <span className="price-label"><WhatsAppIcon width={15} height={15} />{price.label}</span>
                              <span className="price-value tabular-nums">{price.value}</span>
                            </a>
                          ) : (
                            <div key={price.label} className="menu-price-line">
                              <span className="price-label">{price.label}</span>
                              <span className="price-value tabular-nums">{price.value}</span>
                            </div>
                          )
                        )}
                      </div>
                      <div className="menu-card-footer">
                        <span className="menu-meta">{item.meta}</span>
                        {item.href.startsWith('/') ? (
                          <Link href={item.href} className="card-action">
                            <span>{item.actionLabel}</span>
                          </Link>
                        ) : item.external ? (
                          <a href={item.href} target="_blank" rel="noopener noreferrer" className="card-action">
                            <span>{item.actionLabel}</span>
                          </a>
                        ) : (
                          <a href={item.href} className="card-action">
                            <span>{item.actionLabel}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
