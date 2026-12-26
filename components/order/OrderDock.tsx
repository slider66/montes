'use client'

import { usePathname } from 'next/navigation'
import { useCart, formatEuro } from './CartProvider'
import { GOOGLE_MAPS_URL } from '@/lib/contacto'

function BagSvg() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 7h12l1 13H5L6 7z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  )
}

export function OrderDock() {
  const { count, total, openCart } = useCart()
  const pathname = usePathname()
  const cartaHref = pathname === '/' ? '#carta' : '/#carta'

  return (
    <nav className="order-dock" aria-label="Acciones rápidas de pedido">
      <a href={cartaHref} className="dock-i">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 4h14v16H5z" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
        <span>Carta</span>
      </a>
      <a href="tel:+34633771163" className="dock-i">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />
        </svg>
        <span>Llamar</span>
      </a>
      <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="dock-i">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.4" />
        </svg>
        <span>Cómo llegar</span>
      </a>
      <button type="button" className={`dock-cart ${count > 0 ? 'has-items' : ''}`} onClick={openCart} aria-haspopup="dialog">
        <span className="dc-center">
          <BagSvg />
          <span className="dc-label">Pedido</span>
          <span className={`dc-count ${count > 0 ? 'has-count' : ''}`} aria-hidden="true">{count}</span>
        </span>
        <span className={`dc-total tabular-nums ${count > 0 ? 'has-val' : ''}`} aria-hidden={count === 0}>
          {count > 0 ? formatEuro(total) : ''}
        </span>
      </button>
    </nav>
  )
}
