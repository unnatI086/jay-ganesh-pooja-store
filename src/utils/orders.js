import {
  ORDER_COUNTER_KEY,
  ORDERS_STORAGE_KEY,
  STORE_NAME,
  STORE_WHATSAPP_NUMBER,
} from '../config'
import { formatINR } from '../data/products'

export const ORDER_STATUSES = [
  'Pending Confirmation',
  'Confirmed',
  'Packed',
  'Dispatched',
  'Delivered',
  'Cancelled',
]

export function getStoredOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function peekNextOrderId() {
  try {
    const current = Number(localStorage.getItem(ORDER_COUNTER_KEY))
    if (Number.isFinite(current) && current >= 1000) {
      return `SR-${current + 1}`
    }
    const existing = getStoredOrders()
    if (existing.length > 0) {
      const nums = existing
        .map((o) => Number(String(o.orderId || '').replace(/^(SR|JG)-/, '')))
        .filter((n) => Number.isFinite(n) && n >= 1000)
      if (nums.length > 0) {
        return `SR-${Math.max(...nums) + 1}`
      }
    }
  } catch {
    // Fallback below
  }
  return 'SR-1001'
}

export function allocateNextOrderId() {
  const nextId = peekNextOrderId()
  const numeric = Number(nextId.replace('SR-', '').replace('JG-', ''))
  try {
    localStorage.setItem(ORDER_COUNTER_KEY, String(numeric))
  } catch {
    // Ignore storage errors
  }
  return nextId
}

export function saveOrder({
  orderId,
  customer,
  deliveryNote = '',
  items,
  subtotal,
  savings = 0,
  deliveryCharge,
  grandTotal,
  paymentMethod = 'To be confirmed',
  source = 'Website',
}) {
  const order = {
    orderId: orderId || allocateNextOrderId(),
    status: 'Pending Confirmation',
    timestamp: new Date().toISOString(),
    source,
    paymentMethod,
    customer: {
      fullName: customer?.fullName?.trim() || '',
      phone: customer?.phone?.trim() || '',
      address: customer?.address?.trim() || '',
      city: customer?.city?.trim() || '',
      pincode: customer?.pincode?.trim() || '',
    },
    deliveryNote: deliveryNote?.trim() || '',
    items: items.map((item) => ({
      cartKey: item.cartKey,
      id: item.id,
      name: item.name,
      variant: item.variant || 'Standard',
      quantity: item.quantity,
      price: item.price,
      lineTotal: item.price * item.quantity,
    })),
    subtotal,
    savings,
    deliveryCharge,
    grandTotal,
  }

  try {
    const existing = getStoredOrders()
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([order, ...existing]))
  } catch {
    // Ignore storage quota or private-mode errors
  }

  return order
}

export function updateOrderStatus(orderId, nextStatus) {
  const existing = getStoredOrders()
  const updated = existing.map((order) =>
    order.orderId === orderId ? { ...order, status: nextStatus } : order
  )
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // Ignore storage quota errors
  }
  return updated
}

export function normalizeWhatsAppPhone(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '')
  if (!digits) return STORE_WHATSAPP_NUMBER
  if (digits.length === 10) return `91${digits}`
  return digits
}

export function buildCustomerWhatsAppReplyUrl(order) {
  const customerName = order.customer?.fullName?.trim() || 'Devotee'
  const phone = normalizeWhatsAppPhone(order.customer?.phone)
  const message = `Namaste ${customerName}, your ${STORE_NAME} order #${order.orderId} is ${order.status}! Thank you for shopping with us.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function buildWhatsAppOrderMessage(order, { isCopy = false } = {}) {
  const customer = order.customer || {}
  const deliveryLabel =
    order.deliveryCharge === 0 ? 'FREE' : formatINR(order.deliveryCharge)

  const header = isCopy
    ? `Namaste ${STORE_NAME}! 🙏 Sharing a copy of my order:`
    : `Namaste ${STORE_NAME}! 🙏 I would like to place/confirm my order:`

  const itemLines = (order.items || []).map((item, idx) => {
    const lineTotal = item.lineTotal ?? item.price * item.quantity
    return `${idx + 1}. ${item.name} (${item.variant || 'Standard'}) × ${item.quantity} — ${formatINR(lineTotal)}`
  })

  const lines = [
    header,
    '',
    `*Order ID:* ${order.orderId}`,
    `*Status:* ${order.status || 'Pending Confirmation'}`,
    '',
    '*Items Ordered:*',
    ...itemLines,
    '',
    `Subtotal: ${formatINR(order.subtotal)}`,
  ]

  if (order.savings > 0) {
    lines.push(`Festive Savings: -${formatINR(order.savings)}`)
  }
  lines.push(`Delivery Charge: ${deliveryLabel}`)
  lines.push(`*Grand Total: ${formatINR(order.grandTotal)}*`)
  lines.push('')
  lines.push('*Customer Details:*')
  lines.push(`Name: ${customer.fullName || 'To be shared'}`)
  lines.push(`Phone: ${customer.phone || 'To be shared'}`)
  lines.push(`Address: ${customer.address || 'To be shared'}`)
  lines.push(`City: ${customer.city || 'To be shared'}`)
  lines.push(`Pincode: ${customer.pincode || 'To be shared'}`)
  lines.push(`Delivery Note: ${order.deliveryNote?.trim() || 'None'}`)

  if (order.paymentMethod) {
    lines.push(`Payment Preference: ${order.paymentMethod}`)
  }

  return lines.join('\n')
}

export function buildWhatsAppOrderUrl(order, options) {
  const message = buildWhatsAppOrderMessage(order, options)
  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function formatOrderTimestamp(isoString) {
  try {
    return new Date(isoString).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  } catch {
    return isoString
  }
}
