import Image from 'next/image'
import { CtaLink } from './CtaLink'
import { GOOGLE_MAPS_URL, WHATSAPP_GENERAL_URL } from '@/lib/contacto'

export function FinalCTA() {
  return (
    <section className="final-cta-section" aria-labelledby="final-cta-heading">
      <div className="site-canvas final-cta-grid">
        <div className="final-cta-copy">
          <h2 id="final-cta-heading">La tortilla de mañana se encarga hoy.</h2>
          <p>
            Escríbenos por WhatsApp con el sabor, el tamaño y la hora que te venga bien. Sin formularios ni pago online: te confirmamos el pedido y pagas en el local al recogerla.
          </p>
          <div className="final-cta-actions">
            <CtaLink href={WHATSAPP_GENERAL_URL} external variant="dark" size="large" arrow="up">
              Encargar por WhatsApp
            </CtaLink>
            <CtaLink href="tel:+34633771163" variant="text" className="final-phone-link">
              Llamar al 633 77 11 63
            </CtaLink>
          </div>
          <p className="final-cta-smallprint">
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="final-cta-address-link">Recogida en C/ Postas, 2 · Abrir en Google Maps ↗</a>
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
