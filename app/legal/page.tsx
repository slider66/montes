import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/ui/SiteHeader'

export const metadata: Metadata = {
  title: 'Información legal, privacidad y cookies',
  description: 'Información legal, política de privacidad y política de cookies de Café & Tortilla Montes.',
}

export default function LegalPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenido-principal" className="legal-page site-canvas">
        <Link href="/" className="hero-text-link legal-back-link">Volver a la página principal</Link>
        <h1>Información <em>legal</em></h1>
        <p className="legal-lead">Condiciones de uso e información sobre privacidad y cookies del sitio web de Café &amp; Tortilla Montes.</p>

        <div className="legal-content">
          <section id="aviso-legal" aria-labelledby="aviso-heading">
            <h2 id="aviso-heading">Aviso legal</h2>
            <p><strong>Titular del establecimiento:</strong> Café &amp; Tortilla Montes.</p>
            <p><strong>Domicilio del local:</strong> <a href="https://www.google.com/maps/place/CAF%C3%89+Y+TORTILLA+MONTES/@40.6779209,-3.616233,17z/data=!4m6!3m5!1s0xd43d197e8f5f68f:0x48b5f64482687d4b!8m2!3d40.6779209!4d-3.616233!16s%2Fg%2F11gr63kts5" target="_blank" rel="noopener noreferrer" className="inline-accent-link">C/ Postas, 2, 28750 San Agustín del Guadalix (Google Maps ↗)</a>, Comunidad de Madrid, España.</p>
            <p><strong>Contacto:</strong> teléfono y WhatsApp +34 633 77 11 63.</p>
            <p>Este sitio presenta la carta, los horarios, la ubicación y los canales de contacto y encargo del establecimiento. Los precios y productos de temporada pueden cambiar; los pedidos se confirman al recogerlos en el local o a través de los canales de contacto indicados.</p>
            <p>Las imágenes ilustrativas de origen o proceso están identificadas como referencia en su pie de foto. Las opiniones mostradas proceden de perfiles públicos de clientes y se enlazan con su fuente.</p>
          </section>

          <section id="privacidad" aria-labelledby="privacidad-heading">
            <h2 id="privacidad-heading">Privacidad</h2>
            <p>Cuando realizas un encargo online facilitas nombre, teléfono y dirección de correo electrónico para gestionar el pedido, preparar tu tortilla para la fecha elegida y enviarte la confirmación correspondiente. El pago se realiza en el local el día de la recogida.</p>
            <p>Los datos se utilizan únicamente para la gestión del encargo, la comunicación relacionada con él y el cumplimiento de obligaciones legales que resulten aplicables. No se venden datos personales a terceros. Para ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación o portabilidad, contacta en el teléfono o WhatsApp +34 633 77 11 63 indicando tu solicitud.</p>
          </section>

          <section id="cookies" aria-labelledby="cookies-heading">
            <h2 id="cookies-heading">Cookies</h2>
            <p>Este sitio utiliza una cookie técnica de sesión o de demostración cuando se prueba la función de encargos. Además, se integran servicios de medición y analítica (Google Analytics, Vercel Analytics y Vercel Speed Insights) y contenido incrustado de Google Maps, que pueden establecer sus propias cookies o identificadores según la configuración del navegador.</p>
            <p>Puedes eliminar o bloquear las cookies desde la configuración de privacidad de tu navegador. El bloqueo de cookies técnicas puede impedir recordar preferencias durante la demostración del sistema de encargos.</p>
          </section>
        </div>
      </main>
    </>
  )
}
