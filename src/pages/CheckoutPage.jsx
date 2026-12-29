import { useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Eye,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Wallet,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatINR } from '../data/products'
import { assetUrl } from '../utils/assetUrl'
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatOrderTimestamp,
  peekNextOrderId,
  saveOrder,
} from '../utils/orders'

export default function CheckoutPage() {
  const location = useLocation()
  const formRef = useRef(null)
  const { items, subtotal, savings, shipping, total, orderNote, setOrderNote, clearCart, showToast } =
    useCart()

  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [orderPlaced, setOrderPlaced] = useState(() => location.state?.confirmedOrder || null)
  const [showPreview, setShowPreview] = useState(false)
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  })

  const paymentLabel =
    paymentMethod === 'upi'
      ? 'UPI (GPay / PhonePe / Paytm)'
      : paymentMethod === 'card'
      ? 'Credit / Debit Card'
      : 'Cash on Delivery'

  const nextOrderId = peekNextOrderId()

  const previewOrder = useMemo(
    () => ({
      orderId: nextOrderId,
      status: 'Pending Confirmation',
      source: 'WhatsApp',
      paymentMethod: paymentLabel,
      customer: form,
      deliveryNote: orderNote,
      items: items.map((item) => ({
        ...item,
        lineTotal: item.price * item.quantity,
      })),
      subtotal,
      savings,
      deliveryCharge: shipping,
      grandTotal: total,
    }),
    [nextOrderId, paymentLabel, form, orderNote, items, subtotal, savings, shipping, total]
  )

  const whatsappPreviewMessage = useMemo(
    () => buildWhatsAppOrderMessage(previewOrder),
    [previewOrder]
  )

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappPreviewMessage)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard permission errors
    }
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    const saved = saveOrder({
      customer: form,
      deliveryNote: orderNote,
      items,
      subtotal,
      savings,
      deliveryCharge: shipping,
      grandTotal: total,
      paymentMethod: paymentLabel,
      source: 'Website',
    })
    setOrderPlaced(saved)
    clearCart()
  }

  const handleWhatsAppOrder = () => {
    if (formRef.current && !formRef.current.reportValidity()) {
      return
    }
    const saved = saveOrder({
      customer: form,
      deliveryNote: orderNote,
      items,
      subtotal,
      savings,
      deliveryCharge: shipping,
      grandTotal: total,
      paymentMethod: paymentLabel,
      source: 'WhatsApp',
    })
    const url = buildWhatsAppOrderUrl(saved)
    window.open(url, '_blank', 'noopener,noreferrer')
    showToast(`Order ${saved.orderId} saved — opening WhatsApp`)
    setOrderPlaced(saved)
    clearCart()
  }

  if (orderPlaced) {
    const copyWhatsAppUrl = buildWhatsAppOrderUrl(orderPlaced, { isCopy: true })

    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <div className="rounded-3xl border border-[#EDE2D2] bg-white p-7 shadow-sm sm:p-11">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534]">
            <CheckCircle2 className="h-9 w-9" />
          </span>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
            Shubh Order Recorded
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#521810]">
            Thank You for Your Order
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5C4336]">
            {orderPlaced.customer?.fullName ? (
              <>
                Thank you, <strong>{orderPlaced.customer.fullName}</strong>.
              </>
            ) : (
              'Thank you.'
            )}{' '}
            Your order{' '}
            <strong className="rounded-md bg-[#FEF3C7] px-2 py-0.5 text-[#7C2D12]">
              {orderPlaced.orderId}
            </strong>{' '}
            has been saved with status <strong>{orderPlaced.status}</strong>.
          </p>

          {/* Status & Source chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-3 py-1 text-[#92400E]">
              <Clock className="h-3 w-3" />
              {orderPlaced.status}
            </span>
            <span
              className={`rounded-full px-3 py-1 ${
                orderPlaced.source === 'WhatsApp'
                  ? 'bg-[#DCFCE7] text-[#166534]'
                  : 'bg-[#FAF3E8] text-[#7C2D12]'
              }`}
            >
              Source: {orderPlaced.source}
            </span>
            <span className="rounded-full border border-[#EDE2D2] bg-white px-3 py-1 text-[#6E5547]">
              {formatOrderTimestamp(orderPlaced.timestamp)}
            </span>
          </div>

          {/* Itemized order snapshot */}
          <div className="mt-6 rounded-2xl border border-[#F0E4D4] bg-[#FFFBF5] p-5 text-left text-xs text-[#5C4336]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE2D2] pb-3">
              <span className="font-semibold uppercase tracking-wider text-[#7C2D12]">
                Order #{orderPlaced.orderId}
              </span>
              <span className="text-sm font-bold text-[#7C2D12]">
                {formatINR(orderPlaced.grandTotal)}
              </span>
            </div>

            <ul className="mt-3 space-y-1.5">
              {orderPlaced.items.map((item) => (
                <li key={item.cartKey || `${item.id}-${item.variant}`} className="flex justify-between gap-2">
                  <span>
                    {item.name} ({item.variant}) × {item.quantity}
                  </span>
                  <span className="font-medium text-[#3B261C]">
                    {formatINR(item.lineTotal ?? item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-3 space-y-1 border-t border-[#EDE2D2] pt-3">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-medium text-[#3B261C]">{formatINR(orderPlaced.subtotal)}</dd>
              </div>
              {orderPlaced.savings > 0 && (
                <div className="flex justify-between text-[#166534]">
                  <dt>Festive Savings</dt>
                  <dd className="font-semibold">−{formatINR(orderPlaced.savings)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt>Delivery Charge</dt>
                <dd className="font-medium text-[#3B261C]">
                  {orderPlaced.deliveryCharge === 0 ? (
                    <span className="font-semibold text-[#166534]">Free</span>
                  ) : (
                    formatINR(orderPlaced.deliveryCharge)
                  )}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#EDE2D2] pt-2 text-sm font-bold text-[#7C2D12]">
                <dt>Grand Total</dt>
                <dd>{formatINR(orderPlaced.grandTotal)}</dd>
              </div>
            </dl>

            <div className="mt-3.5 space-y-1 border-t border-[#EDE2D2] pt-3">
              <p>
                <strong className="text-[#3B261C]">Customer:</strong>{' '}
                {orderPlaced.customer?.fullName || 'To be shared on WhatsApp'}
              </p>
              <p>
                <strong className="text-[#3B261C]">Phone:</strong>{' '}
                {orderPlaced.customer?.phone || 'To be shared on WhatsApp'}
              </p>
              <p>
                <strong className="text-[#3B261C]">Delivering to:</strong>{' '}
                {[
                  orderPlaced.customer?.address,
                  orderPlaced.customer?.city,
                  orderPlaced.customer?.pincode,
                ]
                  .filter(Boolean)
                  .join(', ') || 'To be shared on WhatsApp'}
              </p>
              <p>
                <strong className="text-[#3B261C]">Payment:</strong> {orderPlaced.paymentMethod}
              </p>
              {orderPlaced.deliveryNote && (
                <p>
                  <strong className="text-[#3B261C]">Delivery Note:</strong>{' '}
                  {orderPlaced.deliveryNote}
                </p>
              )}
            </div>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={copyWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#166534]"
            >
              <MessageCircle className="h-4.5 w-4.5" />
              Send Copy to WhatsApp
            </a>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center rounded-full bg-[#7C2D12] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#5C1F0C]"
            >
              Continue Shopping
            </Link>
          </div>
          <p className="mt-4 text-[11px] italic text-[#9A7D6A]">
            Order saved locally in your browser history (localStorage: settu_rituals_orders).
          </p>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#7C2D12]">Your cart is empty</h1>
        <p className="mt-3 text-sm text-[#6E5547]">
          Add pooja essentials or a complete kit to proceed to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#7C2D12] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5C1F0C]"
        >
          Browse Store
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFFBF5] pb-20">
      <div className="bg-lotus-subtle border-b border-[#EDE2D2] bg-[#FAF3E8]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C2D12] hover:text-[#D97706]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Shop
          </Link>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-serif text-3xl font-bold text-[#7C2D12]">Checkout</h1>
            <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#92400E]">
              Next Order ID: {nextOrderId}
            </span>
          </div>
          <p className="mt-1 text-sm text-[#6E5547]">
            Place your order on the website or send it directly to confirm on WhatsApp.
          </p>
        </div>
      </div>

      <form
        ref={formRef}
        onSubmit={handlePlaceOrder}
        className="mx-auto grid max-w-7xl gap-8 px-4 pt-10 sm:px-6 lg:grid-cols-12 lg:px-8"
      >
        {/* Left: Customer Details + Payment */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-[#EDE2D2] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-xl font-semibold text-[#7C2D12]">Customer Details</h2>
            <p className="mt-1 text-xs text-[#8C705F]">
              Fields marked * are required for both website and WhatsApp checkout.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="mb-1.5 block text-xs font-semibold text-[#5C4336]"
                >
                  Full Name *
                </label>
                <input
                  id="checkout-name"
                  required
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Recipient's full name"
                  className="h-11 w-full rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] px-4 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="mb-1.5 block text-xs font-semibold text-[#5C4336]"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="checkout-phone"
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98XXXXXXXX"
                  className="h-11 w-full rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] px-4 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-address"
                  className="mb-1.5 block text-xs font-semibold text-[#5C4336]"
                >
                  Address (Flat / House, Street &amp; Landmark) *
                </label>
                <input
                  id="checkout-address"
                  required
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="e.g., 12 Shanti Niwas, Near Ganesh Temple"
                  className="h-11 w-full rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] px-4 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-city"
                  className="mb-1.5 block text-xs font-semibold text-[#5C4336]"
                >
                  City *
                </label>
                <input
                  id="checkout-city"
                  required
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Pune"
                  className="h-11 w-full rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] px-4 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-pincode"
                  className="mb-1.5 block text-xs font-semibold text-[#5C4336]"
                >
                  Pincode *
                </label>
                <input
                  id="checkout-pincode"
                  required
                  type="text"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={form.pincode}
                  onChange={(e) =>
                    setForm({ ...form, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })
                  }
                  placeholder="411030"
                  className="h-11 w-full rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] px-4 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-note"
                  className="mb-1.5 block text-xs font-semibold text-[#5C4336]"
                >
                  Delivery Note (Optional)
                </label>
                <textarea
                  id="checkout-note"
                  rows={3}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="E.g., Deliver before Friday morning pooja, leave with watchman, add gift message..."
                  className="w-full resize-none rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] px-4 py-3 text-sm text-[#3B261C] placeholder:text-[#9C8272] focus:border-[#D97706] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#EDE2D2] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-xl font-semibold text-[#7C2D12]">Payment Preference</h2>
            <p className="mt-1 text-xs text-[#8C705F]">
              Choose how you prefer to complete payment upon confirmation.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { id: 'upi', label: 'UPI', sub: 'GPay / PhonePe', icon: Smartphone },
                { id: 'card', label: 'Card', sub: 'Credit / Debit', icon: CreditCard },
                { id: 'cod', label: 'Cash on Delivery', sub: 'Pay at doorstep', icon: Wallet },
              ].map(({ id, label, sub, icon: Icon }) => {
                const selected = paymentMethod === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPaymentMethod(id)}
                    className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                      selected
                        ? 'border-[#7C2D12] bg-[#FAF3E8] ring-1 ring-[#7C2D12]'
                        : 'border-[#EDE2D2] bg-white hover:border-[#D97706]'
                    }`}
                  >
                    <Icon className="h-5 w-5 text-[#D97706]" />
                    <span className="mt-2.5 text-sm font-semibold text-[#7C2D12]">{label}</span>
                    <span className="text-[11px] text-[#8C705F]">{sub}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right: Order Summary + Both Actions */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-[#EDE2D2] bg-white p-6 shadow-sm sm:p-7">
            <h2 className="font-serif text-xl font-semibold text-[#7C2D12]">Order Summary</h2>

            <ul className="mt-5 max-h-72 divide-y divide-[#F4EAE0] overflow-y-auto pr-1">
              {items.map((item) => (
                <li key={item.cartKey} className="flex items-center gap-3 py-3">
                  <img
                    src={assetUrl(item.image)}
                    alt={item.name}
                    className="h-14 w-14 shrink-0 rounded-xl border border-[#F0E4D4] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-sm font-semibold text-[#3B261C]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#8C705F]">
                      {item.variant} × {item.quantity}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-[#7C2D12]">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2 border-t border-[#EDE2D2] pt-4 text-sm">
              <div className="flex justify-between text-[#6E5547]">
                <dt>Subtotal</dt>
                <dd className="font-medium text-[#3B261C]">{formatINR(subtotal)}</dd>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-[#166534]">
                  <dt>Festive Savings</dt>
                  <dd className="font-semibold">−{formatINR(savings)}</dd>
                </div>
              )}
              <div className="flex justify-between text-[#6E5547]">
                <dt>Delivery Charge</dt>
                <dd className="font-medium text-[#3B261C]">
                  {shipping === 0 ? (
                    <span className="font-semibold text-[#166534]">Free</span>
                  ) : (
                    formatINR(shipping)
                  )}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#F0E4D4] pt-3 text-lg font-bold text-[#7C2D12]">
                <dt>Grand Total</dt>
                <dd>{formatINR(total)}</dd>
              </div>
            </dl>

            {/* Primary Order Actions */}
            <div className="mt-6 space-y-3">
              <button
                type="submit"
                className="flex w-full items-center justify-center rounded-full bg-[#7C2D12] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#7C2D12]/20 transition hover:bg-[#5C1F0C] active:scale-[0.99]"
              >
                Place Order · {formatINR(total)}
              </button>

              <button
                type="button"
                onClick={handleWhatsAppOrder}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#15803D]/20 transition hover:bg-[#166534] active:scale-[0.99]"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                Order / Confirm on WhatsApp
              </button>
            </div>

            {/* Preview & copy helpers */}
            <div className="mt-3 flex items-center justify-center gap-4 text-[11.5px]">
              <button
                type="button"
                onClick={() => setShowPreview((v) => !v)}
                className="inline-flex items-center gap-1 font-medium text-[#7C2D12] hover:text-[#D97706]"
              >
                <Eye className="h-3.5 w-3.5" />
                {showPreview ? 'Hide WhatsApp Preview' : 'Preview WhatsApp Message'}
              </button>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1 font-medium text-[#7C2D12] hover:text-[#D97706]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#166534]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? 'Copied!' : 'Copy Summary'}
              </button>
            </div>

            {showPreview && (
              <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap rounded-2xl border border-[#EDE2D2] bg-[#FFFBF5] p-3.5 font-sans text-[11.5px] leading-relaxed text-[#4A3226]">
                {whatsappPreviewMessage}
              </pre>
            )}

            <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#8C705F]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#D97706]" />
              100% Pure Temple-Grade Guarantee
            </p>
          </div>
        </aside>
      </form>
    </div>
  )
}
