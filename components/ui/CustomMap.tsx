'use client'

import { useEffect, useRef, useState } from 'react'
import * as maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import styleJson from '@/lib/maplibre-style.json'
import { GOOGLE_MAPS_URL } from '@/lib/contacto'

const MONTES_CENTER: [number, number] = [-3.616233, 40.6779209]
const INITIAL_ZOOM = 16.2

export function CustomMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(media.matches)
    const onChange = () => setReducedMotion(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    let map: maplibregl.Map
    try {
      maplibregl.setWorkerUrl('/maplibre/maplibre-gl-worker.mjs')
      map = new maplibregl.Map({
        container: el,
        style: styleJson as unknown as maplibregl.StyleSpecification,
        center: MONTES_CENTER,
        zoom: INITIAL_ZOOM,
        pitch: 0,
        bearing: 0,
        minZoom: 4,
        maxZoom: 19,
        scrollZoom: false,
        dragRotate: false,
        pitchWithRotate: false,
        touchZoomRotate: true,
        doubleClickZoom: true,
        keyboard: true,
        attributionControl: { compact: true },
        fadeDuration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 250,
      })
    } catch {
      setFailed(true)
      return
    }

    mapRef.current = map

    const pinEl = document.createElement('button')
    pinEl.type = 'button'
    pinEl.className = 'montes-map-pin'
    pinEl.setAttribute('aria-label', 'Indicador de Café & Tortilla Montes, C/ Postas, 2. Mostrar información.')
    pinEl.innerHTML = '<span class="montes-map-pin-logo"><img src="/logo-montes.webp" alt="" width="78" height="78" /></span><span class="montes-map-pin-tip" aria-hidden="true"></span>'

    const popupNode = document.createElement('div')
    popupNode.className = 'montes-popup-content'
    const title = document.createElement('p')
    title.className = 'montes-popup-title'
    title.textContent = 'Café & Tortilla Montes'
    const addr = document.createElement('p')
    addr.className = 'montes-popup-addr'
    addr.textContent = 'C/ Postas, 2 · 28750 San Agustín del Guadalix'
    popupNode.append(title, addr)

    const isMobileInit = window.innerWidth < 768
    const popup = new maplibregl.Popup({
      className: 'montes-map-popup',
      anchor: isMobileInit ? 'top' : 'bottom',
      offset: isMobileInit ? [0, 4] : [0, -108],
      closeOnClick: false,
      closeOnMove: false,
      maxWidth: window.innerWidth < 768 ? '275px' : '285px',
    }).setDOMContent(popupNode)

    const marker = new maplibregl.Marker({ element: pinEl, anchor: 'bottom' })
      .setLngLat(MONTES_CENTER)
      .setPopup(popup)
      .addTo(map)

    pinEl.addEventListener('click', (e) => {
      e.stopPropagation()
      if (marker.getPopup().isOpen()) marker.getPopup().remove()
      else marker.togglePopup()
    })

    map.once('load', () => {
      setLoaded(true)
      const isMobile = window.innerWidth < 768
      map.jumpTo({ center: MONTES_CENTER, padding: isMobile ? { top: 60, bottom: 120, left: 16, right: 16 } : { top: 40, bottom: 80, left: 20, right: 20 } })
      map.getCanvas().setAttribute('aria-label', 'Mapa interactivo de Café & Tortilla Montes en C/ Postas, 2, San Agustín del Guadalix')
      if (window.innerWidth >= 1024 && !popup.isOpen()) marker.togglePopup()
    })

    return () => {
      popup.remove()
      marker.remove()
      map.remove()
      mapRef.current = null
    }
  }, [])

  const duration = reducedMotion ? 0 : 350

  return (
    <div className="custom-map-shell">
      <div ref={containerRef} className="custom-map-canvas" role="region" aria-label="Mapa de la ubicación de Café & Tortilla Montes" />

      {!loaded && !failed && (
        <div className="custom-map-skeleton" aria-hidden="true">
          <span className="custom-map-skeleton-dot" />
        </div>
      )}

      {failed && (
        <div className="custom-map-fallback">
          <p>Mapa interactivo no disponible en este navegador.</p>
          <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-small"><span>Abrir en Google Maps</span></a>
        </div>
      )}

      <div className="custom-map-controls" role="group" aria-label="Controles del mapa">
        <button type="button" onClick={() => mapRef.current?.zoomIn({ duration })} aria-label="Acercar mapa">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        </button>
        <button type="button" onClick={() => mapRef.current?.zoomOut({ duration })} aria-label="Alejar mapa">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.easeTo({ center: MONTES_CENTER, zoom: INITIAL_ZOOM, padding: window.innerWidth < 768 ? { top: 60, bottom: 120, left: 16, right: 16 } : { top: 40, bottom: 80, left: 20, right: 20 }, duration: reducedMotion ? 0 : 650 })}
          aria-label="Centrar mapa en Café & Tortilla Montes"
          title="Centrar en Montes"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="1.5" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
          </svg>
        </button>
      </div>
    </div>
  )
}
