import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)

const CART_STORAGE_KEY = 'settu_rituals_cart_v1'
const NOTE_STORAGE_KEY = 'settu_rituals_note_v1'
export const FREE_SHIPPING_THRESHOLD = 999
export const STANDARD_SHIPPING_FEE = 69

function loadStoredCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function loadStoredNote() {
  try {
    return localStorage.getItem(NOTE_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadStoredCart)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [orderNote, setOrderNote] = useState(loadStoredNote)

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [items])

  useEffect(() => {
    try {
      if (orderNote) {
        localStorage.setItem(NOTE_STORAGE_KEY, orderNote)
      } else {
        localStorage.removeItem(NOTE_STORAGE_KEY)
      }
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [orderNote])

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now()
    setToast({ id, message, type })
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current))
    }, 2800)
  }, [])

  const addToCart = useCallback(
    (product, quantity = 1, selectedVariant = null, { openDrawer = false } = {}) => {
      const variantLabel = selectedVariant?.label || product.weight || 'Standard'
      const unitPrice = selectedVariant?.price ?? product.price
      const unitMrp = selectedVariant?.mrp ?? product.mrp ?? unitPrice
      const cartKey = `${product.id}__${variantLabel}`

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.cartKey === cartKey)
        if (existingIndex >= 0) {
          const updated = [...prev]
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: Math.min(25, updated[existingIndex].quantity + quantity),
          }
          return updated
        }
        return [
          ...prev,
          {
            cartKey,
            id: product.id,
            name: product.name,
            category: product.category,
            image: product.image,
            variant: variantLabel,
            price: unitPrice,
            mrp: unitMrp,
            quantity: Math.min(25, quantity),
          },
        ]
      })

      showToast(`${product.name} added to your Pooja Thali`)
      if (openDrawer) {
        setIsCartOpen(true)
      }
    },
    [showToast]
  )

  const updateQuantity = useCallback((cartKey, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: Math.max(0, Math.min(25, item.quantity + delta)) }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }, [])

  const setItemQuantity = useCallback((cartKey, nextQty) => {
    const qty = Number(nextQty)
    if (Number.isNaN(qty)) return
    if (qty <= 0) {
      setItems((prev) => prev.filter((item) => item.cartKey !== cartKey))
      return
    }
    setItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: Math.min(25, qty) } : item
      )
    )
  }, [])

  const removeFromCart = useCallback(
    (cartKey) => {
      setItems((prev) => {
        const removed = prev.find((i) => i.cartKey === cartKey)
        if (removed) showToast(`Removed ${removed.name}`, 'info')
        return prev.filter((item) => item.cartKey !== cartKey)
      })
    },
    [showToast]
  )

  const clearCart = useCallback(() => {
    setItems([])
    setOrderNote('')
  }, [])

  const openCart = useCallback(() => setIsCartOpen(true), [])
  const closeCart = useCallback(() => setIsCartOpen(false), [])
  const dismissToast = useCallback(() => setToast(null), [])

  const cartStats = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const totalMrp = items.reduce((sum, item) => sum + (item.mrp || item.price) * item.quantity, 0)
    const savings = Math.max(0, totalMrp - subtotal)
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE
    const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
    const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)
    const total = subtotal + shipping

    return {
      totalItems,
      subtotal,
      totalMrp,
      savings,
      shipping,
      remainingForFreeShipping,
      freeShippingProgress,
      total,
    }
  }, [items])

  const value = useMemo(
    () => ({
      items,
      isCartOpen,
      toast,
      orderNote,
      setOrderNote,
      addToCart,
      updateQuantity,
      setItemQuantity,
      removeFromCart,
      clearCart,
      openCart,
      closeCart,
      showToast,
      dismissToast,
      ...cartStats,
    }),
    [
      items,
      isCartOpen,
      toast,
      orderNote,
      addToCart,
      updateQuantity,
      setItemQuantity,
      removeFromCart,
      clearCart,
      openCart,
      closeCart,
      showToast,
      dismissToast,
      cartStats,
    ]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return ctx
}
