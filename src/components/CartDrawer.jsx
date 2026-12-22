import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import { FREE_SHIPPING_THRESHOLD, useCart } from '../context/CartContext'
import { formatINR } from '../data/products'
import { buildWhatsAppOrderUrl, saveOrder } from '../utils/orders'
import { assetUrl } from '../utils/assetUrl'

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    subtotal,
    savings,
    shipping,
    total,
    remainingForFreeShipping,
    freeShippingProgress,
    orderNote,
    setOrderNote,
    clearCart,
    showToast,
  } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && isCartOpen) closeCart()
    }
    if (isCartOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKey)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [isCartOpen, closeCart])

  if (!isCartOpen) return null

  const handleCheckout = () => {
    closeCart()
    navigate('/checkout')
  }

  const handleWhatsAppOrder = () => {
    const order = saveOrder({
      customer: {},
      deliveryNote: orderNote,
      items,
      subtotal,
      savings,
      deliveryCharge: shipping,
      grandTotal: total,
      paymentMethod: 'Confirm via WhatsApp',
      source: 'WhatsApp',
    })
    const url = buildWhatsAppOrderUrl(order)
    window.open(url, '_blank', 'noopener,noreferrer')
    showToast(`Order ${order.orderId} saved — opening WhatsApp`)
    clearCart()
    closeCart()
    navigate('/checkout', { state: { confirmedOrder: order } })
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart">
      {/* Backdrop */}
      <div
        className="animate-fade-in fixed inset-0 bg-[#2C1810]/45 backdrop-blur-[2px]"
        onClick={closeCart}
      />

      {/* Drawer panel */}
      <aside className="animate-slide-in-right relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFFBF5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EDE2D2] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF3E8] text-[#7C2D12]">
              <ShoppingBag className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="font-serif text-lg font-semibold text-[#7C2D12]">Your Pooja Thali</h2>
              <p className="text-xs text-[#8C705F]">
                {items.reduce((sum, i) => sum + i.quantity, 0)} item(s) selected
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6E5547] transition hover:bg-[#FAF3E8] hover:text-[#7C2D12]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        {items.length > 0 && (
          <div className="border-b border-[#EDE2D2] bg-[#FEF3C7]/45 px-5 py-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#5C3414]">
              <Truck className="h-4 w-4 shrink-0 text-[#D97706]" />
              {remainingForFreeShipping > 0 ? (
                <span>
                  Add <strong className="text-[#7C2D12]">{formatINR(remainingForFreeShipping)}</strong> more for{' '}
                  <strong>Free Delivery</strong>
                </span>
              ) : (
                <span className="font-semibold text-[#166534]">
                  Shubh! You’ve unlocked Free Delivery across India.
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EAD9BE]">
              <div
                className="h-full rounded-full bg-[#D97706] transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-4 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#FAF3E8] text-[#D97706]">
                <ShoppingBag className="h-9 w-9" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-[#7C2D12]">
                Your thali is currently empty
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6E5547]">
                Explore pure kumkum, sandalwood agarbatti, handcrafted brass diyas, and complete
                pooja kits.
              </p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#7C2D12] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5C1F0C]"
              >
                Explore Pooja Essentials
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex gap-3.5 rounded-2xl border border-[#EDE2D2] bg-white p-3"
                >
                  <Link
                    to={`/product/${item.id}`}
                    onClick={closeCart}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#FAF4EC]"
                  >
                    <img
                      src={assetUrl(item.image)}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.id}`}
                        onClick={closeCart}
                        className="line-clamp-2 font-serif text-[14.5px] font-semibold leading-snug text-[#3B261C] hover:text-[#7C2D12]"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartKey)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-md p-1 text-[#9C8272] transition hover:bg-[#FAF3E8] hover:text-[#800020]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-0.5 text-[11.5px] text-[#8C705F]">{item.variant}</p>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-full border border-[#E6D8C5] bg-[#FFFBF5]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center rounded-full text-[#7C2D12] transition hover:bg-[#FAF3E8]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-semibold text-[#3B261C]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center rounded-full text-[#7C2D12] transition hover:bg-[#FAF3E8]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-bold text-[#7C2D12]">
                          {formatINR(item.price * item.quantity)}
                        </p>
                        {item.mrp > item.price && (
                          <p className="text-[11px] text-[#9C8272] line-through">
                            {formatINR(item.mrp * item.quantity)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Optional gift/ritual note */}
              <div className="rounded-2xl border border-[#EDE2D2] bg-white p-3.5">
                <label
                  htmlFor="pooja-order-note"
                  className="text-xs font-semibold text-[#7C2D12]"
                >
                  Gift Message / Muhurat Note (Optional)
                </label>
                <textarea
                  id="pooja-order-note"
                  rows={2}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="E.g., Please dispatch before Friday Sankashti..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] px-3 py-2 text-xs text-[#3B261C] placeholder:text-[#9C8272] focus:border-[#D97706] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Summary footer */}
        {items.length > 0 && (
          <div className="border-t border-[#EDE2D2] bg-white px-5 py-4 shadow-[0_-6px_24px_rgba(124,45,18,0.06)]">
            <dl className="space-y-2 text-sm">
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
                <dt>Delivery (Free above {formatINR(FREE_SHIPPING_THRESHOLD)})</dt>
                <dd className="font-medium text-[#3B261C]">
                  {shipping === 0 ? (
                    <span className="font-semibold text-[#166534]">Free</span>
                  ) : (
                    formatINR(shipping)
                  )}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#F0E4D4] pt-2.5 text-base font-bold text-[#7C2D12]">
                <dt>Total</dt>
                <dd>{formatINR(total)}</dd>
              </div>
            </dl>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={handleCheckout}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#7C2D12] px-6 py-3 text-sm font-semibold text-[#FFFBF5] shadow-md shadow-[#7C2D12]/20 transition hover:bg-[#5C1F0C] active:scale-[0.99]"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleWhatsAppOrder}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#15803D]/20 transition hover:bg-[#166534] active:scale-[0.99]"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                Order / Confirm on WhatsApp
              </button>
            </div>

            <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-[#8C705F]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#D97706]" />
              100% Pure · Secure Packing · Easy Replacement
            </p>
          </div>
        )}
      </aside>
    </div>
  )
}
