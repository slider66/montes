import { CtaLink } from './CtaLink'
import { ClockIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons'

const MAPS_URL = 'https://www.google.com/maps/place/CAF%C3%89+Y+TORTILLA+MONTES/@40.6779209,-3.616233,17z/data=!4m6!3m5!1s0xd43d197e8f5f68f:0x48b5f64482687d4b!8m2!3d40.6779209!4d-3.616233!16s%2Fg%2F11gr63kts5'
const MAP_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1200!2d-3.616233!3d40.6779209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd43d197e8f5f68f%3A0x48b5f64482687d4b!2sCAF%C3%89%20Y%20TORTILLA%20MONTES!5e0!3m2!1ses!2ses&maptype=roadmap'

const DAYS = [
  { label: 'Lunes', key: 'monday' },
  { label: 'Martes', key: 'tuesday' },
  { label: 'Miércoles', key: 'wednesday' },
  { label: 'Jueves', key: 'thursday' },
  { label: 'Viernes', key: 'friday' },
  { label: 'Sábado', key: 'saturday' },
  { label: 'Domingo', key: 'sunday' },
]

export function LocationHours({ estado }: { estado: { abierto: boolean; mensaje: string } }) {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: 'Europe/Madrid' }).toLowerCase()

  return (
    <section id="horario" className="section-block location-section" aria-labelledby="location-heading">
      <div className="site-canvas">
        <div className="section-heading-grid">
          <div className="col-span-full lg:col-start-1 lg:col-span-8">
            <h2 id="location-heading">Tu esquina de siempre, <em>en C/ Postas.</em></h2>
          </div>
          <div className="col-span-full lg:col-start-9 lg:col-span-4 section-heading-side">
            <p>Ven a desayunar, pide para llevar o pasa a recoger tu encargo. Te esperamos desde primera hora.</p>
          </div>
        </div>

        <div className="location-grid">
          <div className="location-info-panel">
            <div className={`open-banner ${estado.abierto ? 'is-open' : ''}`}>
              <span className={`status-dot ${estado.abierto ? 'is-open' : ''}`} aria-hidden="true" />
              <span>{estado.mensaje}</span>
            </div>

            <div className="location-address-block">
              <PinIcon width={24} height={24} />
              <div>
                <p className="location-address">C/ Postas, 2</p>
                <p className="location-city">28750 San Agustín del Guadalix, Madrid</p>
              </div>
            </div>

            <div className="hours-table-wrap">
              <div className="hours-title-row">
                <ClockIcon width={20} height={20} />
                <h3>Horario de apertura</h3>
              </div>
              <ul className="hours-list">
                {DAYS.map((day) => (
                  <li key={day.key} className={today === day.key ? 'is-today' : ''}>
                    <span className="hours-day">
                      {day.label}
                      {today === day.key && <span className="today-badge">Hoy</span>}
                    </span>
                    <span className="hours-time tabular-nums">07:00 – 14:00</span>
                  </li>
                ))}
              </ul>
              <p className="hours-footnote">Horario publicado por el local. En festivos, consulta nuestro Instagram o escríbenos por WhatsApp antes de venir.</p>
            </div>

            <div className="location-contact-buttons">
              <CtaLink href="tel:+34633771163" variant="primary" arrow="none" className="contact-btn-with-icon">
                <PhoneIcon width={18} height={18} className="inline-icon" />
                <span>633 77 11 63</span>
              </CtaLink>
              <a href="https://www.instagram.com/cafeytortillamontes/" target="_blank" rel="noopener noreferrer" className="icon-text-link">
                <InstagramIcon width={20} height={20} />
                <span>@cafeytortillamontes</span>
              </a>
            </div>

            <div className="service-tags" aria-label="Servicios del local">
              <span>Para llevar</span>
              <span>Comer en el local</span>
              <span>Catering</span>
              <span>Sin servicio a domicilio</span>
            </div>
          </div>

          <div className="location-map-panel">
            <iframe
              src={MAP_EMBED}
              title="Mapa interactivo de Café & Tortilla Montes en C/ Postas, 2, San Agustín del Guadalix"
              className="location-map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-overlay-card">
              <div>
                <p className="map-card-title">Café &amp; Tortilla Montes</p>
                <p className="map-card-sub">C/ Postas, 2 · San Agustín del Guadalix</p>
              </div>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-small">
                <span>Cómo llegar</span>
              </a>
            </div>
            <a href="https://wa.me/34633771163" target="_blank" rel="noopener noreferrer" className="map-whatsapp-link">
              <WhatsAppIcon width={20} height={20} />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
