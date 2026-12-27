import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getSabores } from '@/lib/edge-config'
import { esTiempoTorrijas } from '@/lib/temporada'
import { GOOGLE_MAPS_URL, whatsappUrl } from '@/lib/contacto'
import { CartProvider } from '@/components/order/CartProvider'
import { CateringCatalog } from '@/components/order/CateringCatalog'
import { SiteHeader } from '@/components/ui/SiteHeader'
import { SiteFooter } from '@/components/ui/SiteFooter'
import { WhatsAppIcon } from '@/components/ui/Icons'

export const revalidate = 30

export const metadata: Metadata = {
  title: 'Catering y encargos a domicilio — Tortillas y croquetas para eventos',
  description:
    'Catering y encargos de Café & Tortilla Montes: tortillas artesanales de 6 y 12 huevos, croquetas caseras y desayunos para eventos, reuniones y envíos a domicilio en San Agustín del Guadalix. Solicita tu encargo por WhatsApp.',
  alternates: { canonical: '/catering' },
}

const SABORES_DEMO = [
  {
    id: 'clasica-con',
    nombre: 'Clásica con Cebolla',
    descripcion: 'La receta de siempre. Huevo, patata y cebolla pochada a fuego lento. Jugosa por dentro, dorada por fuera.',
    emoji: '🥚',
    precio: 8.00,
    precioGrande: 14.50,
    nota: '6 huevos · 12 huevos disponible',
    activo: true,
    imagenUrl: '/tortillas/clasica-abierta.webp',
  },
  {
    id: 'clasica-sin',
    nombre: 'Clásica sin Cebolla',
    descripcion: 'La pureza del huevo y la patata. Para los que prefieren el sabor más directo y tradicional.',
    emoji: '🍳',
    precio: 8.00,
    precioGrande: 14.50,
    nota: '6 huevos · 12 huevos disponible',
    activo: true,
    imagenUrl: '/tortillas/clasica-sin-cebolla.webp',
  },
  {
    id: 'jamon-queso',
    nombre: 'Jamón York y Queso',
    descripcion: 'Tortilla de patata rellena con jamón york y queso fundido en el centro. Un clásico que nunca falla.',
    emoji: '🧀',
    precio: 10.00,
    precioGrande: 18.50,
    nota: 'Rellena · 6 huevos · 12 huevos disponible',
    activo: true,
    imagenUrl: '/tortillas/jamon-queso.webp',
  },
  {
    id: 'chorizo',
    nombre: 'Chorizo',
    descripcion: 'Rellena de chorizo casero. Sabor intenso y tradicional en cada corte.',
    emoji: '🌶️',
    precio: 10.00,
    precioGrande: 18.50,
    nota: 'Rellena · 6 huevos · 12 huevos disponible',
    activo: true,
    imagenUrl: '/tortillas/chorizo.webp',
  },
  {
    id: 'cebolla-caramelizada',
    nombre: 'Cebolla Caramelizada',
    descripcion: 'Rellena de cebolla caramelizada a fuego lento. Dulce, tierna y con ese punto meloso que funde con el huevo.',
    emoji: '🧅',
    precio: 10.00,
    precioGrande: 18.50,
    nota: 'Rellena · 6 huevos · 12 huevos disponible',
    activo: true,
    imagenUrl: '/tortillas/clasica-abierta.webp',
  },
  {
    id: 'morcilla',
    nombre: 'Morcilla',
    descripcion: 'Tortilla rellena de morcilla. Sabor profundo y contundente, ideal para los paladares más atrevidos.',
    emoji: '🫙',
    precio: 10.00,
    precioGrande: 18.50,
    nota: 'Rellena · 6 huevos · 12 huevos disponible',
    activo: true,
    imagenUrl: '/tortillas/morcilla.webp',
  },
]

const SABOR_TORRIJAS = {
  id: 'torrijas',
  nombre: 'Torrijas de Semana Santa',
  descripcion: 'Edición especial de temporada. Pan brioche empapado en leche, huevo y canela, dorado en aceite de oliva. Solo disponibles en Semana Santa.',
  emoji: '🍞',
  precio: 2.50,
  nota: 'Tiempo limitado · Solo Semana Santa',
  activo: true,
  esTemporada: true,
  imagenUrl: '/tortillas/torrijas.webp',
} as const

const DESAYUNOS_EVENTO_WA = whatsappUrl(
  'Hola Montes, quiero pedir presupuesto de desayunos / coffee break para una reunión o evento. Os cuento fecha, lugar y número de personas.'
)

export default async function CateringPage() {
  const sabores = await getSabores()
  const saboresBase = sabores.length > 0 ? sabores : SABORES_DEMO
  const saboresFinales = esTiempoTorrijas() ? [...saboresBase, SABOR_TORRIJAS] : saboresBase

  return (
    <CartProvider>
      <SiteHeader />
      <main id="contenido-principal">
        <section className="catering-hero" aria-labelledby="catering-hero-title">
          <div className="catering-hero-bg" aria-hidden="true">
            <Image
              src="/tortillas/clasica-abierta.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="catering-hero-bg-img"
            />
            <div className="catering-hero-shade" />
          </div>
          <div className="site-canvas catering-hero-inner">
            <div className="catering-hero-copy">
              <h1 id="catering-hero-title">Catering y encargos, <em>con sabor a casa.</em></h1>
              <p className="catering-hero-sub">
                Tortillas artesanales y croquetas caseras para celebraciones, reuniones y grupos. Pide en nuestra carta con precios claros y elige recogida en el local, envío a domicilio o servicio para tu evento.
              </p>
              <div className="catering-hero-actions">
                <a href="#catalogo-catering" className="btn btn-primary btn-large">
                  <span>Ver catálogo y precios</span>
                </a>
                <Link href="/" className="btn btn-secondary btn-large">
                  <span>Volver a la web</span>
                </Link>
              </div>
              <ul className="catering-hero-badges" aria-label="Datos clave de encargos">
                <li>Precios de carta sin sorpresas</li>
                <li>Confirmación personal por WhatsApp</li>
                <li>Recomendamos 48 h de antelación</li>
              </ul>
            </div>
          </div>
        </section>

        <CateringCatalog sabores={saboresFinales} />

        <section className="section-block catering-extra-section" aria-labelledby="catering-extra-heading">
          <div className="site-canvas">
            <div className="catering-extra-grid">
              <div className="catering-extra-card">
                <h2 id="catering-extra-heading">¿Buscas algo distinto para tu evento?</h2>
                <p>
                  Para desayunos completos de empresa, coffee breaks, bandejas variadas o un servicio de catering a medida, cuéntanos cuántas personas sois y qué tienes en mente. Te preparamos presupuesto sin compromiso.
                </p>
                <div className="catering-extra-actions">
                  <a href={DESAYUNOS_EVENTO_WA} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-large">
                    <WhatsAppIcon width={18} height={18} aria-hidden="true" />
                    <span>Consultar presupuesto a medida</span>
                  </a>
                </div>
              </div>
              <div className="catering-extra-info">
                <h3>Antes de enviar tu solicitud</h3>
                <ul>
                  <li><strong>Recogida en local:</strong> en <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-accent-link">C/ Postas, 2</a>, de martes a domingo de 07:00 a 14:00. Pagas al recoger.</li>
                  <li><strong>Envío a domicilio:</strong> indica tu dirección en la cesta. Confirmamos si llegamos a esa zona y los portes antes de cerrar el encargo.</li>
                  <li><strong>Catering y eventos:</strong> necesitamos conocer fecha, hora y número de invitados. Para grupos o fechas señaladas, avisa con al menos 48 horas.</li>
                  <li><strong>Sin pasarela de pago:</strong> no se cobra nada en la web. Todo se confirma respondiendo en el chat de WhatsApp del local.</li>
                </ul>
                <p className="catering-extra-phone">¿Prefieres hablar con nosotros? Llama al <a href="tel:+34633771163" className="inline-accent-link">633 77 11 63</a>.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </CartProvider>
  )
}
