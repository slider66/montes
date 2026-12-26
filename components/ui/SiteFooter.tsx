import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRightIcon, InstagramIcon, WhatsAppIcon } from './Icons'

const MAPS_URL = 'https://www.google.com/maps/place/CAF%C3%89+Y+TORTILLA+MONTES/@40.6779209,-3.616233,17z/data=!4m6!3m5!1s0xd43d197e8f5f68f:0x48b5f64482687d4b!8m2!3d40.6779209!4d-3.616233!16s%2Fg%2F11gr63kts5'

export function SiteFooter({ encargosActivo }: { encargosActivo: boolean }) {
  return (
    <footer className="site-footer">
      <div className="site-canvas footer-grid">
        <div className="footer-brand">
          <Link href="/" className="footer-brand-link">
            <Image src="/logo-montes.webp" alt="" width={104} height={104} className="footer-logo" />
            <div>
              <p className="footer-brand-name">Café &amp; Tortilla <em>Montes</em></p>
              <p className="footer-tagline">Sabor tradicional desde 2011</p>
            </div>
          </Link>
          <p className="footer-brand-copy">Cafetería especializada en tortillas artesanales, desayunos, para llevar y catering en San Agustín del Guadalix.</p>
        </div>

        <div className="footer-column">
          <h2 className="footer-heading">Contacto</h2>
          <ul className="footer-list">
            <li>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="footer-link">
                C/ Postas, 2, 28750 San Agustín del Guadalix
              </a>
            </li>
            <li><a href="tel:+34633771163" className="footer-link">Teléfono: 633 77 11 63</a></li>
            <li><a href="https://wa.me/34633771163" target="_blank" rel="noopener noreferrer" className="footer-link">WhatsApp: 633 77 11 63</a></li>
            <li className="footer-static-text">Todos los días · 07:00 – 14:00</li>
          </ul>
        </div>

        <div className="footer-column">
          <h2 className="footer-heading">Navegación</h2>
          <ul className="footer-list">
            <li><Link href="#carta" className="footer-link">La carta</Link></li>
            <li><Link href="#origen" className="footer-link">Nuestra historia</Link></li>
            <li><Link href="#opiniones" className="footer-link">Opiniones</Link></li>
            <li><Link href="#horario" className="footer-link">Horario y ubicación</Link></li>
            {encargosActivo && <li><Link href="/encargo" className="footer-link footer-link-accent">Hacer un encargo</Link></li>}
          </ul>
        </div>

        <div className="footer-column">
          <h2 className="footer-heading">Síguenos</h2>
          <div className="footer-social-list">
            <a href="https://www.instagram.com/cafeytortillamontes/" target="_blank" rel="noopener noreferrer" className="social-card">
              <InstagramIcon width={22} height={22} />
              <span>
                <strong>Instagram</strong>
                <small>@cafeytortillamontes</small>
              </span>
              <ArrowUpRightIcon width={18} height={18} className="social-arrow" />
            </a>
            <a href="https://wa.me/34633771163" target="_blank" rel="noopener noreferrer" className="social-card">
              <WhatsAppIcon width={22} height={22} />
              <span>
                <strong>WhatsApp directo</strong>
                <small>Pedidos y consultas</small>
              </span>
              <ArrowUpRightIcon width={18} height={18} className="social-arrow" />
            </a>
          </div>
        </div>
      </div>

      <div className="site-canvas footer-bottom">
        <p>© {new Date().getFullYear()} Café &amp; Tortilla Montes · San Agustín del Guadalix</p>
        <nav className="legal-links" aria-label="Enlaces legales">
          <Link href="/legal#aviso-legal" className="legal-link">Aviso legal</Link>
          <Link href="/legal#privacidad" className="legal-link">Privacidad</Link>
          <Link href="/legal#cookies" className="legal-link">Cookies</Link>
        </nav>
        <a href="https://webpc.es" target="_blank" rel="noopener noreferrer" className="developer-credit">Desarrollado por webpc.es</a>
      </div>
    </footer>
  )
}
