import Image from 'next/image'
import { CtaLink } from './CtaLink'
import { GOOGLE_MAPS_URL } from '@/lib/contacto'

export function FinalCTA() {
  return (
    <section className="final-cta-section" aria-labelledby="final-cta-heading">
      <div className="site-canvas final-cta-grid">
        <div className="final-cta-copy">
          <h2 id="final-cta-heading">La tortilla de mañana se prepara hoy.</h2>
          <p>
            Elige sabores y tamaños en la carta y monta tu pedido con calma. Nos llega completo y te respondemos confirmando disponibilidad, importe final y hora de recogida. Pagas en el local.
          </p>
          <div className="final-cta-actions">
            <CtaLink href="#carta" variant="dark" size="large">
              Preparar mi pedido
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
