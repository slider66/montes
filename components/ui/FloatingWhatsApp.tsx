'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { WhatsAppIcon } from './Icons'

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="floating-whatsapp-wrap"
        >
          <a
            href="https://wa.me/34633771163?text=Hola%20Montes%2C%20quiero%20hacer%20un%20pedido."
            target="_blank"
            rel="noopener noreferrer"
            className="floating-whatsapp"
            aria-label="Contactar con Café & Tortilla Montes por WhatsApp"
          >
            <WhatsAppIcon width={26} height={26} />
            <span className="floating-whatsapp-tooltip" aria-hidden="true">¿Hablamos? Escríbenos por WhatsApp</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
