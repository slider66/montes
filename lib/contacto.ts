export const WHATSAPP_PHONE = '34633771163'

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_GENERAL_URL = whatsappUrl(
  'Hola Montes, quiero encargar para recoger en el local. ¿Me confirmáis disponibilidad y hora de recogida?'
)

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/CAF%C3%89+Y+TORTILLA+MONTES/@40.6779209,-3.616233,17z/data=!4m6!3m5!1s0xd43d197e8f5f68f:0x48b5f64482687d4b!8m2!3d40.6779209!4d-3.616233!16s%2Fg%2F11gr63kts5'

export const INSTAGRAM_URL = 'https://www.instagram.com/cafeytortillamontes/'
