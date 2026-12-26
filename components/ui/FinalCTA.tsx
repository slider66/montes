import Image from 'next/image'
import { CtaLink } from './CtaLink'

const WHATSAPP_URL = 'https://wa.me/34633771163?text=Hola%20Montes%2C%20quiero%20encargar%20una%20tortilla.'

export function FinalCTA({ encargosActivo }: { encargosActivo: boolean }) {
  return (
    <section className="final-cta-section" aria-labelledby="final-cta-heading">
      <div className="site-canvas final-cta-grid">
        <div className="final-cta-copy">
          <h2 id="final-cta-heading">La tortilla de mañana se encarga hoy.</h2>
          <p>
            Elige sabores, tamaños y hora de recogida. Para encargos grandes, reserva con 48 horas de antelación y paga cómodamente en el local al recoger.
          </p>
          <div className="final-cta-actions">
            <CtaLink href={encargosActivo ? '/encargo' : WHATSAPP_URL} external={!encargosActivo} variant="dark" size="large">
              Encargar ahora
            </CtaLink>
            <CtaLink href="tel:+34633771163" variant="text" className="final-phone-link">
              Llamar al 633 77 11 63
            </CtaLink>
          </div>
          <p className="final-cta-smallprint">Recogida en C/ Postas, 2 · Todos los días de 07:00 a 14:00</p>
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
