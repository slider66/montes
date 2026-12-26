'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { Sabor } from '@/lib/types'
import { GOOGLE_MAPS_URL } from '@/lib/contacto'
import { useCart, formatEuro, type OrderProduct } from '@/components/order/CartProvider'
import { CloseIcon } from './Icons'

type Filter = 'todas' | 'clasicas' | 'rellenas' | 'picar' | 'desayuno'

interface ListProduct {
  id: string
  category: Exclude<Filter, 'todas'>
  title: string
  description: string
  image: string
  alt: string
  tag?: string
  variants: Array<{ label: string; price: number }>
  infoHref?: string
  infoLabel?: string
}

const IMAGE_ALTS: Record<string, string> = {
  'clasica-con': 'Tortilla clásica dorada abierta en cuartos sobre tabla de madera oscura, mostrando su interior jugoso.',
  'clasica-sin': 'Tortilla artesanal de superficie tostada cortada sobre madera, con miga tierna de huevo y patata.',
  'jamon-queso': 'Tortilla rellena de jamón york y queso fundido por el corte, servida sobre tabla de madera.',
  'chorizo': 'Tortilla dorada cortada con dados de chorizo y queso fundido en el centro sobre madera rústica.',
  'morcilla': 'Tortilla entera dorada con una porción cortada que muestra morcilla y patata en el interior.',
  'cebolla-caramelizada': 'Tortilla artesanal de patata dorada abierta en cuartos sobre madera oscura, imagen de referencia para la variedad de cebolla caramelizada.',
  'atun': 'Tortilla artesanal dorada servida sobre madera, imagen de referencia para la variedad de atún.',
  'torrijas': 'Rebanadas de torrijas caseras doradas con canela y azúcar dispuestas en un plato blanco.',
}

const FALLBACK_ALT = 'Tortilla artesanal dorada por fuera y jugosa por dentro sobre tabla de madera.'

function resolveImage(sabor: Sabor) {
  if (!sabor.imagenUrl || sabor.imagenUrl.endsWith('/atun.webp')) return '/tortilla-hero.webp'
  return sabor.imagenUrl
}

const CATEGORIES: Array<{ id: Filter; label: string }> = [
  { id: 'todas', label: 'Toda la carta' },
  { id: 'clasicas', label: 'Clásicas' },
  { id: 'rellenas', label: 'Rellenas' },
  { id: 'picar', label: 'Para picar' },
  { id: 'desayuno', label: 'Café y desayunos' },
]

const GROUP_META: Record<Exclude<Filter, 'todas'>, { title: string; note: string; image: string }> = {
  clasicas: { title: 'Tortillas clásicas', note: 'Con cebolla o sin cebolla · 6 y 12 huevos', image: '/tortillas/clasica-abierta.webp' },
  rellenas: { title: 'Tortillas rellenas', note: 'Jamón York y queso, cebolla caramelizada, chorizo y morcilla', image: '/tortillas/jamon-queso.webp' },
  picar: { title: 'Para picar', note: 'Croquetas caseras de jamón para compartir', image: '/carta/croquetas.webp' },
  desayuno: { title: 'Café y desayunos', note: 'En barra, con tarifa del local', image: '/carta/bolleria.webp' },
}

const GROUP_ORDER: Array<Exclude<Filter, 'todas'>> = ['clasicas', 'rellenas', 'picar', 'desayuno']

function PlusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function CartaBento({ sabores }: { sabores: Sabor[] }) {
  const [filter, setFilter] = useState<Filter>('todas')
  const [query, setQuery] = useState('')
  const reducedMotion = useReducedMotion()
  const { openProduct, openCart } = useCart()

  const products: ListProduct[] = useMemo(() => [
    ...sabores.map((sabor) => ({
      id: sabor.id,
      category: (sabor.id === 'clasica-con' || sabor.id === 'clasica-sin' ? 'clasicas' : 'rellenas') as 'clasicas' | 'rellenas',
      title: sabor.nombre,
      description: sabor.descripcion,
      image: resolveImage(sabor),
      alt: IMAGE_ALTS[sabor.id] ?? FALLBACK_ALT,
      tag: sabor.esTemporada ? 'Temporada' : sabor.id === 'clasica-con' || sabor.id === 'clasica-sin' ? undefined : 'Rellena',
      variants: sabor.precioGrande
        ? [
            { label: 'Mediana · 6 huevos', price: sabor.precio },
            { label: 'Grande · 12 huevos', price: sabor.precioGrande },
          ]
        : [{ label: 'Unidad', price: sabor.precio }],
    })),
    {
      id: 'croquetas',
      category: 'picar' as const,
      title: 'Croquetas caseras de jamón',
      description: 'Elaboradas en casa, crujientes por fuera y cremosas por dentro.',
      image: '/carta/croquetas.webp',
      alt: 'Croquetas caseras empanizadas en un plato, una rota en dos para mostrar su interior cremoso de jamón.',
      tag: 'Caseras',
      variants: [
        { label: '6 unidades', price: 6 },
        { label: '12 unidades', price: 12 },
      ],
    },
    {
      id: 'cafe',
      category: 'desayuno' as const,
      title: 'Café recién servido',
      description: 'Café solo, cortado, con leche, cappuccino o descafeinado. Servido en barra en el local.',
      image: '/carta/cafe.webp',
      alt: 'Taza blanca de café con leche sobre una mesa rústica de madera.',
      tag: 'En barra',
      variants: [],
      infoHref: '#desayunos',
      infoLabel: 'Ver desayunos',
    },
    {
      id: 'desayunos-barra',
      category: 'desayuno' as const,
      title: 'Desayunos, pan y bollería',
      description: 'Tostadas con tomate o mantequilla, bocadillos, bollería y zumo de naranja natural. Se sirven en el local o para llevar por teléfono.',
      image: '/carta/bolleria.webp',
      alt: 'Piezas de bollería dorada —croissant y napolitanas— junto a una taza de café con leche sobre madera.',
      tag: 'En barra',
      variants: [],
      infoHref: '#desayunos',
      infoLabel: 'Ver desayunos',
    },
  ], [sabores])

  const normalizedQuery = query.trim().toLowerCase()

  const visibleProducts = useMemo(() => {
    return products.filter((p) => {
      if (filter !== 'todas' && p.category !== filter) return false
      if (!normalizedQuery) return true
      return `${p.title} ${p.description}`.toLowerCase().includes(normalizedQuery)
    })
  }, [products, filter, normalizedQuery])

  const visibleGroups = useMemo(() => {
    return GROUP_ORDER.filter((g) => filter === 'todas' || filter === g)
      .map((g) => ({ id: g, ...GROUP_META[g], items: visibleProducts.filter((p) => p.category === g) }))
      .filter((g) => g.items.length > 0)
  }, [filter, visibleProducts])

  const countByCategory = (id: Filter) => (id === 'todas' ? products.length : products.filter((p) => p.category === id).length)

  const openProductSheet = (item: ListProduct) => {
    if (item.variants.length === 0) return
    const product: OrderProduct = {
      id: item.id,
      title: item.title,
      description: item.description,
      image: item.image,
      alt: item.alt,
      tag: item.tag,
      variantLabel: item.category === 'picar' ? 'Elige formato' : 'Elige tamaño',
      variants: item.variants,
    }
    openProduct(product)
  }

  return (
    <section id="carta" className="section-block menu-section order-list-section" aria-labelledby="menu-heading">
      <div className="site-canvas">
        <div className="section-heading-grid">
          <div className="col-span-full lg:col-start-1 lg:col-span-7">
            <h2 id="menu-heading">La carta de Montes, <em>lista para tu pedido.</em></h2>
          </div>
          <div className="col-span-full lg:col-start-8 lg:col-span-5 section-heading-side">
            <p>
              Añade tus productos al pedido y envíanos la solicitud desde la cesta. Te confirmamos disponibilidad, importe final y hora por WhatsApp; pagas al recoger en <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-accent-link">C/ Postas, 2</a>.
            </p>
          </div>
        </div>

        <div className="order-menu-tools">
          <div className="order-search-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 4.5 4.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar en la carta…"
              aria-label="Buscar productos en la carta"
              className="order-search-input"
            />
            {query && (
              <button type="button" className="order-search-clear" onClick={() => setQuery('')} aria-label="Limpiar búsqueda">
                <CloseIcon width={16} height={16} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="cats" role="group" aria-label="Filtrar productos por categoría">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className="cat-chip"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
              >
                <span>{c.label}</span>
                <span className="cc-n" aria-hidden="true">{countByCategory(c.id)}</span>
              </button>
            ))}
          </div>
          <p className="order-visible-count" aria-live="polite">{visibleProducts.length} {visibleProducts.length === 1 ? 'producto' : 'productos'} en vista</p>
        </div>

        {visibleGroups.length === 0 ? (
          <div className="order-empty-list">
            <p>No encontramos productos para «{query.trim()}» con este filtro.</p>
            <button type="button" className="btn btn-secondary" onClick={() => { setQuery(''); setFilter('todas') }}><span>Ver toda la carta</span></button>
          </div>
        ) : (
          <div className="order-menu-groups">
            {visibleGroups.map((group) => (
              <section key={group.id} className="menu-group-j" aria-label={group.title}>
                <div className="mg-head-j">
                  <div className="mg-photo-j">
                    <Image src={group.image} alt="" width={60} height={60} />
                  </div>
                  <div>
                    <h3 className="mg-title-j">{group.title}<span className="mg-count-j">{group.items.length}</span></h3>
                    <p className="mg-note-j">{group.note}</p>
                  </div>
                </div>

                <motion.div layout={!reducedMotion} className="list-j">
                  <AnimatePresence mode="popLayout">
                    {group.items.map((item) => {
                      const minPrice = item.variants.length > 0 ? Math.min(...item.variants.map((v) => v.price)) : null
                      return (
                        <motion.article
                          key={item.id}
                          layout={!reducedMotion}
                          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: reducedMotion ? 0.1 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="card-j"
                        >
                          {item.variants.length > 0 ? (
                            <button
                              type="button"
                              className="card-hit-j"
                              onClick={() => openProductSheet(item)}
                              aria-haspopup="dialog"
                            >
                              <span className="thumb-j">
                                <Image src={item.image} alt="" width={84} height={84} />
                              </span>
                              <span className="card-info-j">
                                <span className="card-name-j">{item.title}<span className="sr-only"> — elegir tamaño y añadir al pedido</span></span>
                                <span className="card-desc-j">{item.description}</span>
                                {item.tag && <span className="tag-row-j"><span className="pill-tag-j">{item.tag}</span></span>}
                              </span>
                            </button>
                          ) : (
                            <div className="card-hit-j card-hit-static">
                              <span className="thumb-j">
                                <Image src={item.image} alt="" width={84} height={84} />
                              </span>
                              <span className="card-info-j">
                                <span className="card-name-j">{item.title}</span>
                                <span className="card-desc-j">{item.description}</span>
                                {item.tag && <span className="tag-row-j"><span className="pill-tag-j">{item.tag}</span></span>}
                              </span>
                            </div>
                          )}

                          <div className="card-side-j">
                            {minPrice !== null ? (
                              <span className="card-price-j tabular-nums">
                                {item.variants.length > 1 && <small>Desde</small>}
                                {formatEuro(minPrice)}
                              </span>
                            ) : (
                              <span className="card-price-j card-price-local">Precio en local</span>
                            )}
                            {item.variants.length > 0 ? (
                              <button
                                type="button"
                                className="card-add-j"
                                onClick={() => openProductSheet(item)}
                                aria-haspopup="dialog"
                                aria-label={`Añadir ${item.title} (elegir tamaño y cantidad)`}
                              >
                                <PlusIcon />
                              </button>
                            ) : (
                              <a href={item.infoHref} className="card-info-link-j">
                                <span>{item.infoLabel}</span>
                              </a>
                            )}
                          </div>
                        </motion.article>
                      )
                    })}
                  </AnimatePresence>
                </motion.div>
              </section>
            ))}
          </div>
        )}

        <div className="order-menu-foot-cta">
          <button type="button" className="btn btn-primary btn-large" onClick={openCart} aria-haspopup="dialog">
            <span>Revisar mi pedido</span>
          </button>
          <p>Se abrirá tu cesta para revisar cantidades y enviar la solicitud completa.</p>
        </div>
      </div>
    </section>
  )
}
