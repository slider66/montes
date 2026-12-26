import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/ui/SiteHeader'
import { CookieSettingsTrigger } from '@/components/ui/CookieConsent'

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
            <h2 id="cookies-heading">Política de cookies</h2>
            <p>Este sitio solo activa cookies de analítica (Google Analytics) cuando pulsas <strong>«Aceptar»</strong> en el aviso de cookies. Si pulsas <strong>«Rechazar»</strong> o cierras el aviso sin aceptar, Google Analytics no se descarga y no se instala ninguna cookie <code>_ga</code> en tu navegador. Este funcionamiento se respalda con el modo de consentimiento de Google (Consent Mode v2, estado de analítica denegado por defecto).</p>
            <ul>
              <li><strong>Cookies técnicas propias (necesarias):</strong> <code>montes_cookie_consent</code> recuerda tu decisión sobre las cookies de analítica durante 180 días. No se comparte con terceros.</li>
              <li><strong>Cookies de medición (opcionales, solo con tu consentimiento):</strong> Google Analytics (<code>_ga</code> y variantes <code>_ga_*</code>, titularidad de Google Ireland Ltd., finalidad estadística de visitas, duración habitual de 13 meses). Puedes consultar la información de Google en <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="inline-accent-link">policies.google.com/privacy</a>.</li>
              <li><strong>Métricas técnicas y mapas:</strong> Vercel Analytics y Speed Insights miden el rendimiento de forma agregada sin cookies de seguimiento publicitario. El mapa incrustado de Google Maps puede instalar cookies propias de Google al visualizarse; puedes bloquearlas desde tu navegador.</li>
            </ul>
            <p>Puedes cambiar tu elección o retirar el consentimiento en cualquier momento con el mismo nivel de facilidad que al aceptar, pulsando el siguiente botón. Al pasar a rechazar, se bloquea el almacenamiento analítico y se eliminan las cookies de Google Analytics previamente creadas en este dominio:</p>
            <CookieSettingsTrigger label="Gestionar o retirar consentimiento de cookies" className="btn btn-secondary cookie-legal-manage-btn" />
            <p>También puedes bloquear o borrar cookies desde la configuración de privacidad de tu navegador.</p>
          </section>
        </div>
      </main>
    </>
  )
}
