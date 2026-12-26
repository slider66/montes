import { redirect } from 'next/navigation'
import { WHATSAPP_GENERAL_URL } from '@/lib/contacto'

export default function EncargoPage() {
  redirect(WHATSAPP_GENERAL_URL)
}
