import Image from 'next/image'
import { CtaLink } from './CtaLink'
import { GOOGLE_MAPS_URL, whatsappUrl } from '@/lib/contacto'

const RESERVA_WA_URL = whatsappUrl(
  'Hola Montes, quiero reservar una tortilla para recoger en el local. ¿Me confirmáis variedades disponibles y hora de recogida?'
)

export function FinalCTA() {
  return (
    <section className="final-cta-section" aria-labelledby="final-cta-heading">
      <div className="site-canvas final-cta-grid">
        <div className="final-cta-copy">
          <h2 id="final-cta-heading">La tortilla de mañana se prepara hoy.</h2>
          <p>
            Llámanos o escríbenos por WhatsApp y te la dejamos hecha a tu hora para recoger en C/ Postas, 2. Y si es para un grupo, una reunión o una celebración, te preparamos catering a medida.
          </p>
          <div className="final-cta-actions">
            <CtaLink href={RESERVA_WA_URL} variant="dark" size="large" external>
              Reservar tortilla por WhatsApp
            </CtaLink>
            <CtaLink href="tel:+34633771163" variant="text" className="final-phone-link">
              Llamar al 633 77 11 63
            </CtaLink>
          </div>
          <p className="final-cta-smallprint">
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="final-cta-address-link">Recogida en C/ Postas, 2</a>
            {' · '}Mar–Dom de 07:00 a 14:00
          </p>
        </div>

        <div className="final-cta-photo">
          <Image
            src="/tortilla-hero.webp"
            alt="Tortilla de patata entera con un triángulo cortado del que mana el huevo cremoso, sobre fondo neutro y luz suave."
            fill
            sizes="(max-width: 1024px) 100vw, 38vw"
            className="final-cta-image"
          />
        </div>
      </div>
    </section>
  )
}
