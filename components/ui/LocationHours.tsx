import Image from 'next/image'
import { CtaLink } from './CtaLink'
import { CustomMap } from './CustomMap'
import { ClockIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons'
import { GOOGLE_MAPS_URL, INSTAGRAM_URL, WHATSAPP_GENERAL_URL } from '@/lib/contacto'


const DAYS = [
  { label: 'Lunes', key: 'monday', closed: true },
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
            <p>Ven a desayunar a barra, tómate un café con calma o pasa a recoger tu encargo. Estamos de martes a domingo desde primera hora.</p>
          </div>
        </div>

        <div className="location-grid">
          <div className="location-info-panel">
            <div className={`open-banner ${estado.abierto ? 'is-open' : ''}`}>
              <span className={`status-dot ${estado.abierto ? 'is-open' : ''}`} aria-hidden="true" />
              <span>{estado.mensaje}</span>
            </div>

            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="location-address-block location-address-link">
              <PinIcon width={24} height={24} />
              <div>
                <p className="location-address">C/ Postas, 2</p>
                <p className="location-city">28750 San Agustín del Guadalix, Madrid</p>
                <span className="location-maps-hint">Abrir en Google Maps</span>
              </div>
            </a>

            <div className="hours-table-wrap">
              <div className="hours-title-row">
                <ClockIcon width={20} height={20} />
                <h3>Horario de apertura</h3>
              </div>
              <ul className="hours-list">
                {DAYS.map((day) => {
                  const isToday = today === day.key
                  return (
                    <li key={day.key} className={`${isToday ? 'is-today' : ''} ${day.closed ? 'is-closed-day' : ''}`}>
                      <span className="hours-day">
                        {day.label}
                        {isToday && <span className="today-badge">Hoy</span>}
                      </span>
                      <span className="hours-time tabular-nums">{day.closed ? <span className="hours-closed-label">Descanso</span> : '07:00 – 14:00'}</span>
                    </li>
                  )
                })}
              </ul>
              <p className="hours-footnote">Horario según nuestro perfil oficial de Instagram. En festivos o cambios de horario lo anunciamos en Instagram; escríbenos por WhatsApp si tienes dudas antes de venir.</p>
            </div>

            <div className="location-contact-buttons">
              <CtaLink href="tel:+34633771163" variant="primary" className="contact-btn-with-icon">
                <PhoneIcon width={18} height={18} className="inline-icon" />
                <span>633 77 11 63</span>
              </CtaLink>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="icon-text-link">
                <InstagramIcon width={20} height={20} />
                <span>@cafeytortillamontes</span>
              </a>
            </div>

            <div className="service-tags" aria-label="Servicios del local">
              <span>Desayunos en barra</span>
              <span>Para llevar</span>
              <span>Catering para eventos</span>
              <span>Panadería</span>
            </div>
          </div>

          <div className="location-map-panel">
            <CustomMap />
            <div className="map-overlay-card">
              <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="map-card-address-link">
                <Image src="/logo-montes.webp" alt="" width={48} height={48} className="map-card-logo" />
                <div>
                  <p className="map-card-title">Café &amp; Tortilla Montes</p>
                  <p className="map-card-sub">C/ Postas, 2 · San Agustín del Guadalix</p>
                </div>
              </a>
              <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-small">
                <span>Cómo llegar</span>
              </a>
            </div>
            <a href={WHATSAPP_GENERAL_URL} target="_blank" rel="noopener noreferrer" className="map-whatsapp-link">
              <WhatsAppIcon width={20} height={20} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
