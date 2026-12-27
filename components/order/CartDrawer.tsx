'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useCart, formatEuro, type OrderModality } from './CartProvider'
import { CloseIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { GOOGLE_MAPS_URL } from '@/lib/contacto'

const MODALITY_OPTIONS: Array<{ value: OrderModality; title: string; hint: string }> = [
  { value: 'local', title: 'Recogida en local', hint: 'C/ Postas, 2 · San Agustín del Guadalix' },
  { value: 'domicilio', title: 'Envío a domicilio', hint: 'A domicilio u oficina · zona y portes a confirmar' },
  { value: 'evento', title: 'Catering / evento', hint: 'Celebraciones, reuniones y grupos' },
]

function renderWaMarkup(text: string): ReactNode[] {
  return text.split(/(\*[^*\n]+\*|_[^_\n]+_)/g).map((part, i) => {
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <strong key={i}>{part.slice(1, -1)}</strong>
    }
    if (part.startsWith('_') && part.endsWith('_') && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>
    }
    return <span key={i}>{part}</span>
  })
}

export function CartDrawer() {
  const {
    lines,
    count,
    total,
    isOpen,
    form,
    errors,
    lastOrder,
    changeQty,
    removeLine,
    clearCart,
    updateForm,
    openCart,
    closeCart,
    submitOrder,
    startNewOrder,
  } = useCart()

  const dialogRef = useRef<HTMLDialogElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<'edit' | 'sent'>('edit')
  const [clearArmed, setClearArmed] = useState(false)
  const [copied, setCopied] = useState(false)
  const prevOpenRef = useRef(false)
  const clearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      if (!prevOpenRef.current) {
        setView('edit')
        setClearArmed(false)
        setCopied(false)
      }
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }

    prevOpenRef.current = isOpen
    if (isOpen) {
      const prevOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prevOverflow
      }
    }
  }, [isOpen])

  useEffect(() => () => {
    if (clearTimerRef.current) clearTimeout(clearTimerRef.current)
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
  }, [])

  useEffect(() => {
    if (view === 'sent' && panelRef.current) panelRef.current.scrollTop = 0
  }, [view])

  const handleSend = () => {
    const ok = submitOrder()
    if (ok) setView('sent')
  }

  const handleClear = () => {
    if (!clearArmed) {
      setClearArmed(true)
      if (clearTimerRef.current) clearTimeout(clearTimerRef.current)
      clearTimerRef.current = setTimeout(() => setClearArmed(false), 3000)
      return
    }
    clearCart()
    setClearArmed(false)
  }

  const handleCopy = async () => {
    if (!lastOrder) return
    let ok = false
    try {
      await navigator.clipboard.writeText(lastOrder.msg)
      ok = true
    } catch {
      try {
        const ta = document.createElement('textarea')
        ta.value = lastOrder.msg
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.focus()
        ta.select()
        ok = document.execCommand('copy')
        ta.remove()
      } catch {
        ok = false
      }
    }
    setCopied(ok)
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    copyTimerRef.current = setTimeout(() => setCopied(false), 2400)
  }

  const goToMenu = () => {
    closeCart()
    setTimeout(() => {
      document.getElementById('catalogo-catering')?.scrollIntoView({ behavior: 'smooth' })
    }, 120)
  }

  return (
    <dialog
      ref={dialogRef}
      className="order-sheet"
      aria-labelledby="cart-sheet-title"
      onCancel={(event) => {
        event.preventDefault()
        closeCart()
      }}
      onClose={() => {
        if (isOpen) closeCart()
      }}
      onClick={(event) => {
        if (event.target !== dialogRef.current || !panelRef.current) return
        const rect = panelRef.current.getBoundingClientRect()
        const outside =
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        if (outside) closeCart()
      }}
    >
      <div ref={panelRef} className="order-sheet-in">
        <div className="order-sheet-grip" aria-hidden="true"><span /></div>

        <div className="order-sheet-head">
          <div>
            <h2 id="cart-sheet-title">Tu encargo</h2>
            <p className="order-sheet-sub">
              {view === 'sent' && lastOrder ? `Solicitud ${lastOrder.ref}` : count > 0 ? `${count} ${count === 1 ? 'unidad añadida' : 'unidades añadidas'} · catering y encargos` : 'Catering, recogida en local o envío a domicilio'}
            </p>
          </div>
          <button type="button" className="order-close-btn" onClick={closeCart} aria-label="Cerrar pedido">
            <CloseIcon width={20} height={20} aria-hidden="true" />
          </button>
        </div>

        {view === 'sent' && lastOrder ? (
          <div className="order-sent-view">
            <div className="order-sent-badge" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            </div>
            <h3 className="order-sent-title">Tu solicitud está lista · {lastOrder.ref}</h3>
            <p className="order-sent-lead">
              Hemos abierto WhatsApp con tu solicitud de encargo ya redactada. Para enviarla, pulsa <strong>Enviar</strong> en WhatsApp: el local te responderá confirmando disponibilidad, hora, condiciones de entrega si aplica e importe final.
            </p>

            <div className="order-btn-stack">
              <a href={lastOrder.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-large order-full-btn">
                <WhatsAppIcon width={18} height={18} aria-hidden="true" />
                <span>Abrir WhatsApp de nuevo</span>
              </a>
              <button type="button" className={`btn btn-secondary btn-large order-full-btn ${copied ? 'is-copied' : ''}`} onClick={handleCopy} aria-live="polite">
                <span>{copied ? 'Mensaje copiado' : 'Copiar mensaje'}</span>
              </button>
              <button type="button" className="btn btn-secondary btn-large order-full-btn" onClick={startNewOrder}>
                <span>Nuevo pedido</span>
              </button>
            </div>

            <p className="wa-preview-caption">Vista previa del mensaje para WhatsApp</p>
            <div className="wa-preview" aria-label="Vista previa del mensaje de WhatsApp">
              <div className="wa-preview-head">
                <span className="wa-preview-avatar" aria-hidden="true">M</span>
                <div>
                  <strong>Café &amp; Tortilla Montes</strong>
                  <small>El local confirma tu encargo por este chat</small>
                </div>
              </div>
              <div className="wa-preview-body">
                <div className="wa-bubble">
                  <p>{renderWaMarkup(lastOrder.msg)}</p>
                  <div className="wa-bubble-meta">
                    <span>{lastOrder.createdAt}</span>
                    <svg width="18" height="12" viewBox="0 0 28 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m1 8 4.5 4.5L16 2M10 11.5 13 14.5 27 1" /></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : lines.length === 0 ? (
          <div className="order-empty">
            <p className="order-empty-title">Tu encargo está vacío</p>
            <p className="order-empty-copy">Elige en el catálogo de catering el sabor y tamaño de las tortillas o las raciones de croquetas y añádelos aquí. Luego nos envías la solicitud completa de una sola vez.</p>
            <button type="button" className="btn btn-primary btn-large order-full-btn" onClick={goToMenu}>
              <span>Ir al catálogo de catering</span>
            </button>
          </div>
        ) : (
          <>
            <ul className="order-lines" aria-label="Productos en tu pedido">
              {lines.map((line) => (
                <li key={line.key} className="order-line">
                  <div className="order-line-info">
                    <p className="order-line-title">{line.title}</p>
                    <p className="order-line-variant">{line.variantLabel} · {formatEuro(line.unitPrice)} / ud.</p>
                    {line.note && <p className="order-line-note">Nota: {line.note}</p>}
                  </div>
                  <div className="order-line-controls">
                    <div className="order-stepper">
                      <button type="button" className="stepper-btn" onClick={() => changeQty(line.key, -1)} disabled={line.qty <= 1} aria-label={`Quitar una unidad de ${line.title} ${line.variantLabel}`}>−</button>
                      <span className="stepper-qty" aria-live="polite">{line.qty}</span>
                      <button type="button" className="stepper-btn" onClick={() => changeQty(line.key, 1)} disabled={line.qty >= 20} aria-label={`Añadir una unidad de ${line.title} ${line.variantLabel}`}>+</button>
                    </div>
                    <span className="order-line-total tabular-nums">{formatEuro(line.unitPrice * line.qty)}</span>
                    <button type="button" className="order-remove-btn" onClick={() => removeLine(line.key)} aria-label={`Quitar ${line.title} ${line.variantLabel} del pedido`}>
                      Quitar
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="order-totals">
              <div className="order-total-row grand">
                <span>Total productos (estimado)</span>
                <strong className="tabular-nums">{formatEuro(total)}</strong>
              </div>
              <p className="order-total-note">
                Importe calculado con los precios de carta de tortillas y croquetas.{' '}
                {form.modality === 'local'
                  ? 'Pagas en el local al recoger. El local confirma disponibilidad y hora por WhatsApp.'
                  : 'No incluye posibles portes de envío, montaje o servicio de catering: te lo confirmamos todo por WhatsApp antes de cerrar el encargo.'}
              </p>
            </div>

            <div className="order-form-fields">
              <fieldset className="order-fieldset-reset order-modality-fieldset">
                <legend className="order-fieldset-legend">Cómo lo quieres</legend>
                <div className="order-modality-options">
                  {MODALITY_OPTIONS.map((opt) => (
                    <label key={opt.value} className={`order-modality-option ${form.modality === opt.value ? 'is-selected' : ''}`}>
                      <input
                        type="radio"
                        name="order-modality"
                        value={opt.value}
                        checked={form.modality === opt.value}
                        onChange={() => updateForm('modality', opt.value)}
                      />
                      <span className="order-modality-copy">
                        <strong>{opt.title}</strong>
                        <small>{opt.hint}</small>
                      </span>
                    </label>
                  ))}
                </div>
                {form.modality === 'local' && (
                  <p className="order-field-hint">
                    Recogida en <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-accent-link">C/ Postas, 2</a> dentro de nuestro horario (mar–dom de 07:00 a 14:00).
                  </p>
                )}
              </fieldset>
              <div className="order-field">
                <label htmlFor="order-name">Nombre y apellidos</label>
                <input
                  id="order-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => updateForm('name', e.target.value)}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? 'order-name-err' : undefined}
                  placeholder="Ej.: Laura García"
                />
                {errors.name && <p id="order-name-err" className="order-field-error">{errors.name}</p>}
              </div>

              <div className="order-field">
                <label htmlFor="order-phone">Teléfono de contacto</label>
                <input
                  id="order-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => updateForm('phone', e.target.value)}
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? 'order-phone-err' : undefined}
                  placeholder="Ej.: 600 123 456"
                />
                {errors.phone && <p id="order-phone-err" className="order-field-error">{errors.phone}</p>}
              </div>

              {form.modality !== 'local' && (
                <div className="order-field">
                  <label htmlFor="order-address">
                    {form.modality === 'domicilio' ? 'Dirección de entrega' : 'Lugar y dirección del evento'}{' '}
                    {form.modality === 'domicilio' ? null : <small>(opcional, si ya la sabes)</small>}
                  </label>
                  <input
                    id="order-address"
                    type="text"
                    autoComplete="street-address"
                    value={form.address}
                    onChange={(e) => updateForm('address', e.target.value)}
                    aria-invalid={errors.address ? true : undefined}
                    aria-describedby={errors.address ? 'order-address-err' : 'order-address-hint'}
                    placeholder="Calle, número, código postal y localidad"
                  />
                  {errors.address ? (
                    <p id="order-address-err" className="order-field-error">{errors.address}</p>
                  ) : (
                    <p id="order-address-hint" className="order-field-hint">Confirmaremos contigo por WhatsApp que llegamos a esa zona y los portes aplicables.</p>
                  )}
                </div>
              )}

              <div className="order-field">
                <label htmlFor="order-when">
                  {form.modality === 'local' ? 'Día y hora de recogida' : form.modality === 'domicilio' ? 'Día y hora de entrega' : 'Fecha y hora del evento'}{' '}
                  <small>(opcional)</small>
                </label>
                <div className="order-when-row">
                  <input
                    id="order-when"
                    type="text"
                    value={form.when}
                    onChange={(e) => updateForm('when', e.target.value)}
                    placeholder="Ej.: sábado a las 11:00"
                  />
                  <button type="button" className="order-chip-btn" onClick={() => updateForm('when', 'A convenir con el local')}>
                    A convenir
                  </button>
                </div>
                <p className="order-field-hint">Abrimos de martes a domingo de 07:00 a 14:00. Recomendamos al menos 48 h de antelación para grupos, eventos o varias unidades.</p>
              </div>

              <div className="order-field">
                <label htmlFor="order-notes">Comentarios <small>(opcional)</small></label>
                <textarea
                  id="order-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => updateForm('notes', e.target.value)}
                  placeholder="Número de invitados, tipo de evento, indicaciones para la cocina…"
                />
              </div>

              <div className="order-hp" aria-hidden="true">
                <label htmlFor="order-hp">No rellenar</label>
                <input id="order-hp" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <p className="order-anti-fake">Protección del pedido: el local confirma siempre respondiendo en este mismo chat de WhatsApp antes de elaborar.</p>
              <p className="order-consent">
                Al pulsar el botón se abrirá WhatsApp con tu solicitud ya redactada y tendrás que pulsar Enviar allí. El pedido no queda confirmado hasta que el local te responda. Tus datos se usan solo para gestionar este pedido. Consulta la{' '}
                <a href="/legal#privacidad" onClick={closeCart}>política de privacidad</a>.
              </p>
            </div>

            <div className="order-actions-stack">
              <button type="button" className="btn btn-primary btn-large order-full-btn" onClick={handleSend}>
                <WhatsAppIcon width={18} height={18} aria-hidden="true" />
                <span>Enviar solicitud por WhatsApp</span>
              </button>
              <div className="order-secondary-actions">
                <button type="button" className={`btn btn-secondary order-full-btn ${clearArmed ? 'is-armed' : ''}`} onClick={handleClear}>
                  <span>{clearArmed ? 'Pulsa de nuevo para confirmar' : 'Vaciar pedido'}</span>
                </button>
              </div>
              <button type="button" className="order-keep-adding" onClick={openCartKeepAdding}>
                Seguir añadiendo del catálogo
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  )

  function openCartKeepAdding() {
    closeCart()
    setTimeout(() => {
      document.getElementById('catalogo-catering')?.scrollIntoView({ behavior: 'smooth' })
    }, 120)
  }
}
