import { toZonedTime } from 'date-fns-tz'
import { addDays, format } from 'date-fns'

const ZONA = 'Europe/Madrid'
const HORA_APERTURA = 7
const HORA_CIERRE = 14

export const VENTANA_ESTANDAR = 7
export const VENTANA_CUPON = 14

export function esDiaLaboral(fecha: Date): boolean {
  return fecha.getDay() !== 1
}

function siguienteApertura(ahora: Date): Date {
  for (let offset = 0; offset <= 7; offset++) {
    const dia = addDays(ahora, offset)
    if (!esDiaLaboral(dia)) continue
    const candidata = new Date(dia)
    candidata.setHours(HORA_APERTURA, 0, 0, 0)
    if (candidata.getTime() > ahora.getTime()) return candidata
  }
  const fallback = addDays(ahora, 1)
  fallback.setHours(HORA_APERTURA, 0, 0, 0)
  return fallback
}

export function estaAbierto(): boolean {
  const ahora = toZonedTime(new Date(), ZONA)
  const horaDecimal = ahora.getHours() + ahora.getMinutes() / 60
  return esDiaLaboral(ahora) && horaDecimal >= HORA_APERTURA && horaDecimal < HORA_CIERRE
}

export function getEstadoHorario(): {
  abierto: boolean
  mensaje: string
  proximaApertura?: string
} {
  const ahora = toZonedTime(new Date(), ZONA)
  const horaDecimal = ahora.getHours() + ahora.getMinutes() / 60

  if (esDiaLaboral(ahora) && horaDecimal >= HORA_APERTURA && horaDecimal < HORA_CIERRE) {
    const minutosParaCierre = Math.round((HORA_CIERRE - horaDecimal) * 60)
    return {
      abierto: true,
      mensaje: `Abierto ahora · cerramos a las 14:00 (en ${minutosParaCierre} min)`,
    }
  }

  const proxima = siguienteApertura(ahora)
  const proximaIso = format(proxima, "yyyy-MM-dd'T'07:00:00")
  const diasDiferencia = Math.round(
    (new Date(format(proxima, 'yyyy-MM-dd')).getTime() - new Date(format(ahora, 'yyyy-MM-dd')).getTime()) /
      (1000 * 60 * 60 * 24)
  )

  if (ahora.getDay() === 1) {
    return {
      abierto: false,
      mensaje: 'Hoy lunes descansamos · abrimos el martes a las 07:00',
      proximaApertura: proximaIso,
    }
  }

  const weekdayName = new Intl.DateTimeFormat('es-ES', { weekday: 'long', timeZone: ZONA }).format(proxima)
  const cuando = diasDiferencia === 1 ? 'mañana' : `el ${weekdayName}`
  return {
    abierto: false,
    mensaje: `Cerrado ahora · abrimos ${cuando} a las 07:00`,
    proximaApertura: proximaIso,
  }
}

export function getDiasDisponibles(conCupon = false): string[] {
  const dias: string[] = []
  const ahora = toZonedTime(new Date(), ZONA)
  const base = estaAbierto() ? ahora : addDays(ahora, 1)
  const ventana = conCupon ? VENTANA_CUPON : VENTANA_ESTANDAR

  for (let offset = 0; dias.length < ventana && offset < ventana * 2; offset++) {
    const candidato = addDays(base, offset)
    if (esDiaLaboral(candidato)) dias.push(format(candidato, 'yyyy-MM-dd'))
  }

  return dias
}

export function esFechaValida(
  fecha: string,
  conCupon = false
): { valida: boolean; error?: string } {
  const diasDisponibles = getDiasDisponibles(conCupon)

  if (!diasDisponibles.includes(fecha)) {
    const limite = conCupon ? VENTANA_CUPON : VENTANA_ESTANDAR
    return {
      valida: false,
      error: `Solo se pueden reservar los próximos ${limite} días de apertura.`,
    }
  }

  return { valida: true }
}
