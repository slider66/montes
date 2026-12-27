import { getSabores } from '@/lib/edge-config'
import { getEstadoHorario } from '@/lib/horario'
import { esTiempoTorrijas } from '@/lib/temporada'
import { SiteHeader } from '@/components/ui/SiteHeader'
import { HeroVideo } from '@/components/ui/HeroVideo'
import { CartaBento } from '@/components/ui/CartaBento'
import { BreakfastSpotlight } from '@/components/ui/BreakfastSpotlight'
import { CateringSection } from '@/components/ui/CateringSection'
import { OriginStory } from '@/components/ui/OriginStory'
import { ReviewsMarquee } from '@/components/ui/ReviewsMarquee'
import { LocationHours } from '@/components/ui/LocationHours'
import { FinalCTA } from '@/components/ui/FinalCTA'
import { SiteFooter } from '@/components/ui/SiteFooter'

export const revalidate = 30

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

export default async function HomePage() {
  const estado = getEstadoHorario()
  const sabores = await getSabores()
  const saboresBase = sabores.length > 0 ? sabores : SABORES_DEMO
  const saboresFinales = esTiempoTorrijas() ? [...saboresBase, SABOR_TORRIJAS] : saboresBase

  return (
    <>
      <SiteHeader />
      <main id="contenido-principal">
        <HeroVideo estado={estado} />
        <CartaBento sabores={saboresFinales} />
        <BreakfastSpotlight />
        <CateringSection />
        <OriginStory />
        <ReviewsMarquee />
        <LocationHours estado={estado} />
        <FinalCTA />
      </main>
      <SiteFooter />
    </>
  )
}
