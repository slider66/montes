import { getSabores } from '@/lib/edge-config'
import { getStockDia, MAX_TORTILLAS_DIA } from '@/lib/kv'
import { getDiasDisponibles, getEstadoHorario } from '@/lib/horario'
import { esTiempoTorrijas } from '@/lib/temporada'
import { isEncargosEnabled } from '@/lib/features'
import { DemoSwitch } from '@/components/ui/DemoSwitch'
import { SiteHeader } from '@/components/ui/SiteHeader'
import { HeroVideo } from '@/components/ui/HeroVideo'
import { CartaBento } from '@/components/ui/CartaBento'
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
  const diasDisponibles = getDiasDisponibles(false)
  const estado = getEstadoHorario()
  const hoy = diasDisponibles[0]

  const [sabores, stockDia, encargosActivo] = await Promise.all([
    getSabores(),
    getStockDia(hoy),
    isEncargosEnabled(),
  ])

  const saboresBase = sabores.length > 0 ? sabores : SABORES_DEMO
  const saboresFinales = esTiempoTorrijas() ? [...saboresBase, SABOR_TORRIJAS] : saboresBase
  const stockFinal = sabores.length > 0 ? stockDia : MAX_TORTILLAS_DIA

  return (
    <>
      <SiteHeader encargosActivo={encargosActivo} />
      <main id="contenido-principal">
        <HeroVideo estado={estado} encargosActivo={encargosActivo} />
        <CartaBento
          sabores={saboresFinales}
          stockDia={stockFinal}
          fecha={hoy}
          abierto={estado.abierto}
          encargosActivo={encargosActivo}
        />
        <OriginStory />
        <ReviewsMarquee />
        <LocationHours estado={estado} />
        <FinalCTA encargosActivo={encargosActivo} />
      </main>
      <SiteFooter encargosActivo={encargosActivo} />
      {process.env.NODE_ENV === 'development' && <DemoSwitch encargosActivo={encargosActivo} />}
    </>
  )
}
