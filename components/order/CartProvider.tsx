'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { WHATSAPP_PHONE } from '@/lib/contacto'
import { CartDrawer } from './CartDrawer'
import { ProductSheet } from './ProductSheet'
import { OrderDock } from './OrderDock'
import { formatEuro } from './format'

export { formatEuro }

export type OrderModality = 'local' | 'domicilio' | 'evento'

export interface OrderVariant {
  label: string
  price: number
}

export interface OrderProduct {
  id: string
  title: string
  description: string
  image: string
  alt: string
  tag?: string
  variantLabel?: string
  variants: OrderVariant[]
}

export interface CartItemInput {
  productId: string
  title: string
  variantLabel: string
  unitPrice: number
}

export interface CartLine extends CartItemInput {
  key: string
  qty: number
  note?: string
}

export interface OrderForm {
  name: string
  phone: string
  when: string
  notes: string
  modality: OrderModality
  address: string
}

export const DEFAULT_ORDER_FORM: OrderForm = {
  name: '',
  phone: '',
  when: '',
  notes: '',
  modality: 'local',
  address: '',
}

export interface SubmittedOrder {
  ref: string
  msg: string
  url: string
  total: number
  createdAt: string
}

interface CartContextValue {
  lines: CartLine[]
  count: number
  total: number
  hydrated: boolean
  isOpen: boolean
  form: OrderForm
  errors: { name?: string; phone?: string; address?: string }
  toast: string | null
  lastOrder: SubmittedOrder | null
  activeProduct: OrderProduct | null
  addItem: (item: CartItemInput, qty?: number, note?: string) => void
  changeQty: (key: string, delta: number) => void
  removeLine: (key: string) => void
  clearCart: () => void
  updateForm: (field: keyof OrderForm, value: string) => void
  openCart: () => void
  closeCart: () => void
  openProduct: (product: OrderProduct) => void
  closeProduct: () => void
  notify: (message: string) => void
  submitOrder: () => boolean
  startNewOrder: () => void
}

const STORAGE_CART = 'montes_cart_v1'
const STORAGE_FORM = 'montes_order_form_v1'

const CartContext = createContext<CartContextValue | null>(null)

function buildLineKey(item: CartItemInput, note = '') {
  return `${item.productId}::${item.variantLabel}::${note.trim().toLowerCase()}`
}

export const MODALITY_LABELS: Record<OrderModality, string> = {
  local: 'Recogida en local',
  domicilio: 'Envío a domicilio',
  evento: 'Catering / evento',
}

function buildMessage(ref: string, lines: CartLine[], total: number, form: OrderForm) {
  const itemRows = lines.flatMap((line) => {
    const rows = [`— ${line.qty} × ${line.title} (${line.variantLabel}): ${formatEuro(line.unitPrice * line.qty)}`]
    if (line.note?.trim()) rows.push(`   Nota: ${line.note.trim()}`)
    return rows
  })

  const modalityLines =
    form.modality === 'local'
      ? ['Modalidad: Recogida en local (C/ Postas, 2 · San Agustín del Guadalix)']
      : form.modality === 'domicilio'
        ? ['Modalidad: Envío a domicilio (zona y portes a confirmar)', `Dirección de entrega: ${form.address.trim()}`]
        : ['Modalidad: Catering / evento', form.address.trim() ? `Lugar del evento / entrega: ${form.address.trim()}` : 'Lugar del evento: pendiente de concretar']

  const rows = [
    '*NUEVO ENCARGO — CATERING Y PEDIDOS · Café & Tortilla Montes*',
    `Ref: ${ref}`,
    ...modalityLines,
    '',
    '*DETALLE DEL ENCARGO:*',
    ...itemRows,
    '',
    `*TOTAL PRODUCTOS: ${formatEuro(total)}*`,
    '',
    `Cliente: ${form.name.trim()}`,
    `Teléfono: ${form.phone.trim()}`,
    `Día y hora preferidos: ${form.when.trim() || 'Por confirmar con el local'}`,
    form.notes.trim() ? `Comentarios: ${form.notes.trim()}` : '',
    '',
    '_Solicitud pendiente de confirmación por parte del local. Disponibilidad, hora, portes de envío o condiciones de catering e importe final se confirman respondiendo en este chat._',
  ]

  return rows.join('\n').replace(/\n{3,}/g, '\n\n').trim()
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [form, setForm] = useState<OrderForm>(DEFAULT_ORDER_FORM)
  const [hydrated, setHydrated] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState<OrderProduct | null>(null)
  const [errors, setErrors] = useState<{ name?: string; phone?: string; address?: string }>({})
  const [toast, setToast] = useState<string | null>(null)
  const [lastOrder, setLastOrder] = useState<SubmittedOrder | null>(null)
  const openedAtRef = useRef(0)
  const sendingLockRef = useRef(false)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    document.body.classList.add('has-order-dock')
    return () => {
      document.body.classList.remove('has-order-dock')
    }
  }, [])

  useEffect(() => {
    try {
      const rawCart = window.localStorage.getItem(STORAGE_CART)
      if (rawCart) {
        const parsed = JSON.parse(rawCart)
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (l): l is CartLine =>
              l && typeof l.productId === 'string' && typeof l.unitPrice === 'number' &&
              typeof l.title === 'string' && typeof l.variantLabel === 'string' &&
              typeof l.qty === 'number' && l.qty > 0
          ).map((l) => {
            const note = typeof l.note === 'string' ? l.note : ''
            return { ...l, note, qty: Math.min(20, Math.max(1, Math.round(l.qty))), key: buildLineKey(l, note) }
          })
          setLines(valid)
        }
      }
      const rawForm = window.localStorage.getItem(STORAGE_FORM)
      if (rawForm) {
        const parsed = JSON.parse(rawForm)
        setForm({
          name: typeof parsed.name === 'string' ? parsed.name : '',
          phone: typeof parsed.phone === 'string' ? parsed.phone : '',
          when: typeof parsed.when === 'string' ? parsed.when : '',
          notes: typeof parsed.notes === 'string' ? parsed.notes : '',
          modality: parsed.modality === 'domicilio' || parsed.modality === 'evento' ? parsed.modality : 'local',
          address: typeof parsed.address === 'string' ? parsed.address : '',
        })
      }
    } catch {
      // Storage no disponible o datos corruptos
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_CART, JSON.stringify(lines))
    } catch {
      // Ignorar
    }
  }, [lines, hydrated])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_FORM, JSON.stringify(form))
    } catch {
      // Ignorar
    }
  }, [form, hydrated])

  const notify = useCallback((message: string) => {
    setToast(message)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 2400)
  }, [])

  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
  }, [])

  const count = useMemo(() => lines.reduce((acc, l) => acc + l.qty, 0), [lines])
  const total = useMemo(() => lines.reduce((acc, l) => acc + l.qty * l.unitPrice, 0), [lines])

  const addItem = useCallback((item: CartItemInput, qty = 1, note = '') => {
    const cleanNote = note.trim()
    const key = buildLineKey(item, cleanNote)
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key)
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(20, l.qty + qty) } : l))
      }
      return [...prev, { ...item, key, qty: Math.min(20, Math.max(1, qty)), note: cleanNote || undefined }]
    })
    notify(`Añadido: ${item.title} · ${item.variantLabel}`)
  }, [notify])

  const changeQty = useCallback((key: string, delta: number) => {
    setLines((prev) =>
      prev.map((l) => (l.key === key ? { ...l, qty: Math.min(20, Math.max(1, l.qty + delta)) } : l))
    )
  }, [])

  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key))
  }, [])

  const clearCart = useCallback(() => {
    setLines([])
    setErrors({})
  }, [])

  const updateForm = useCallback((field: keyof OrderForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (field === 'name' || field === 'phone' || field === 'address') setErrors((prev) => ({ ...prev, [field]: undefined }))
  }, [])

  const openCart = useCallback(() => {
    setActiveProduct(null)
    openedAtRef.current = Date.now()
    setIsOpen(true)
  }, [])

  const closeCart = useCallback(() => setIsOpen(false), [])
  const openProduct = useCallback((product: OrderProduct) => setActiveProduct(product), [])
  const closeProduct = useCallback(() => setActiveProduct(null), [])

  const submitOrder = useCallback((): boolean => {
    const honeypot = (document.getElementById('order-hp') as HTMLInputElement | null)?.value || ''
    if (honeypot.trim() !== '') return false
    if (sendingLockRef.current) return false
    if (Date.now() - openedAtRef.current < 900) return false

    const nextErrors: { name?: string; phone?: string; address?: string } = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Indica tu nombre para que sepamos a quién atendemos.'
    if (form.phone.replace(/\D/g, '').length < 9) nextErrors.phone = 'Introduce un teléfono válido de al menos 9 dígitos.'
    if (form.modality === 'domicilio' && form.address.trim().length < 5) {
      nextErrors.address = 'Indica la dirección completa de entrega (calle, número y localidad).'
    }
    setErrors(nextErrors)

    if (nextErrors.name || nextErrors.phone || nextErrors.address || lines.length === 0) {
      if (nextErrors.name) document.getElementById('order-name')?.focus()
      else if (nextErrors.phone) document.getElementById('order-phone')?.focus()
      else if (nextErrors.address) document.getElementById('order-address')?.focus()
      return false
    }

    sendingLockRef.current = true
    setTimeout(() => { sendingLockRef.current = false }, 2500)

    const ref = `MT-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
    const msg = buildMessage(ref, lines, total, form)
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`

    window.open(url, '_blank', 'noopener,noreferrer')
    setLastOrder({ ref, msg, url, total, createdAt: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) })
    return true
  }, [form, lines, total])

  const startNewOrder = useCallback(() => {
    clearCart()
    setForm(DEFAULT_ORDER_FORM)
    setLastOrder(null)
    setIsOpen(false)
  }, [clearCart])

  const value = useMemo<CartContextValue>(() => ({
    lines,
    count,
    total,
    hydrated,
    isOpen,
    form,
    errors,
    toast,
    lastOrder,
    activeProduct,
    addItem,
    changeQty,
    removeLine,
    clearCart,
    updateForm,
    openCart,
    closeCart,
    openProduct,
    closeProduct,
    notify,
    submitOrder,
    startNewOrder,
  }), [lines, count, total, hydrated, isOpen, form, errors, toast, lastOrder, activeProduct, addItem, changeQty, removeLine, clearCart, updateForm, openCart, closeCart, openProduct, closeProduct, notify, submitOrder, startNewOrder])

  return (
    <CartContext.Provider value={value}>
      {children}
      <ProductSheet />
      <CartDrawer />
      <OrderDock />
      <div className={`order-toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        {toast ?? ''}
      </div>
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
