'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useCart, formatEuro } from './CartProvider'
import { CloseIcon } from '@/components/ui/Icons'

export function ProductSheet() {
  const { activeProduct, closeProduct, addItem, openCart } = useCart()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const prevActiveRef = useRef(false)

  const [selectedVariant, setSelectedVariant] = useState(0)
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (activeProduct) {
      if (!prevActiveRef.current) {
        setSelectedVariant(0)
        setQty(1)
        setNote('')
      }
      if (!dialog.open) dialog.showModal()
      if (panelRef.current) panelRef.current.scrollTop = 0
    } else if (dialog.open) {
      dialog.close()
    }

    prevActiveRef.current = Boolean(activeProduct)
  }, [activeProduct])

  useEffect(() => {
    if (!activeProduct) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [activeProduct])

  const variant = activeProduct?.variants[selectedVariant] ?? activeProduct?.variants[0]
  const lineTotal = variant ? variant.price * qty : 0

  const handleAdd = () => {
    if (!activeProduct || !variant) return
    addItem(
      { productId: activeProduct.id, title: activeProduct.title, variantLabel: variant.label, unitPrice: variant.price },
      qty,
      note
    )
    closeProduct()
  }

  const handleReviewCart = () => {
    closeProduct()
    setTimeout(openCart, 150)
  }

  return (
    <dialog
      ref={dialogRef}
      className="order-sheet product-sheet"
      aria-labelledby="product-sheet-title"
      onCancel={(event) => {
        event.preventDefault()
        closeProduct()
      }}
      onClose={() => {
        if (activeProduct) closeProduct()
      }}
      onClick={(event) => {
        if (event.target !== dialogRef.current || !panelRef.current) return
        const rect = panelRef.current.getBoundingClientRect()
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
          closeProduct()
        }
      }}
    >
      {activeProduct && (
        <div ref={panelRef} className="order-sheet-in product-sheet-in">
          <div className="order-sheet-grip" aria-hidden="true"><span /></div>

          <div className="product-sheet-photo">
            <Image src={activeProduct.image} alt={activeProduct.alt} fill sizes="(max-width: 700px) 100vw, 600px" className="product-sheet-img" />
            <button type="button" className="product-sheet-close" onClick={closeProduct} aria-label="Cerrar detalle del producto">
              <CloseIcon width={20} height={20} aria-hidden="true" />
            </button>
          </div>

          <div className="product-sheet-body">
            {activeProduct.tag && <span className="product-pill-tag">{activeProduct.tag}</span>}
            <h2 id="product-sheet-title" className="product-sheet-title">{activeProduct.title}</h2>
            <p className="product-sheet-desc">{activeProduct.description}</p>

            {activeProduct.variants.length > 0 && (
              <fieldset className="product-fieldset">
                <legend>{activeProduct.variantLabel ?? 'Elige tamaño o formato'}</legend>
                <div className="product-variant-list">
                  {activeProduct.variants.map((v, idx) => (
                    <label key={v.label} className={`product-opt ${selectedVariant === idx ? 'is-selected' : ''}`}>
                      <span className="product-opt-left">
                        <input
                          type="radio"
                          name="product-variant"
                          value={v.label}
                          checked={selectedVariant === idx}
                          onChange={() => setSelectedVariant(idx)}
                        />
                        <span>{v.label}</span>
                      </span>
                      <span className="product-opt-price tabular-nums">{formatEuro(v.price)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            <fieldset className="product-fieldset">
              <legend>Unidades</legend>
              <div className="product-qty-row">
                <div className="product-stepper">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Restar una unidad">−</button>
                  <output aria-live="polite">{qty}</output>
                  <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} disabled={qty >= 20} aria-label="Sumar una unidad">+</button>
                </div>
                <span className="product-qty-sub">Máx. 20 uds. por línea</span>
              </div>
            </fieldset>

            <div className="order-field">
              <label htmlFor="product-line-note">Nota para este producto <small>(opcional)</small></label>
              <textarea
                id="product-line-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ej.: punto de hechura especial, indicaciones…"
              />
            </div>

            <button type="button" className="order-text-btn" onClick={handleReviewCart}>
              Ver lo que ya tengo en el encargo
            </button>
          </div>

          <div className="product-sheet-foot">
            <button type="button" className="btn btn-primary btn-large order-full-btn" onClick={handleAdd}>
              <span>Añadir al encargo · {formatEuro(lineTotal)}</span>
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
