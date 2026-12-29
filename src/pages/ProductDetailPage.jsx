import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import { formatINR } from '../data/products'
import { assetUrl } from '../utils/assetUrl'

export default function ProductDetailPage() {
  const { id } = useParams()
  return <ProductDetailContent key={id} id={id} />
}

function ProductDetailContent({ id }) {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { products } = useProducts()

  const product = products.find((p) => p.id === id)
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('included')

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#7C2D12]">Item Not Found</h1>
        <p className="mt-3 text-sm text-[#6E5547]">
          This pooja item may have been moved or is temporarily out of stock.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#7C2D12] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shop
        </Link>
      </div>
    )
  }

  const variants = product.variants?.length
    ? product.variants
    : [{ label: product.weight, price: product.price, mrp: product.mrp }]
  const activeVariant = variants[selectedVariantIdx] || variants[0]
  const discountPct =
    activeVariant.mrp > activeVariant.price
      ? Math.round(((activeVariant.mrp - activeVariant.price) / activeVariant.mrp) * 100)
      : 0

  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 4)

  const handleAdd = () => {
    addToCart(product, quantity, activeVariant, { openDrawer: true })
  }

  const handleBuyNow = () => {
    addToCart(product, quantity, activeVariant, { openDrawer: false })
    navigate('/checkout')
  }

  return (
    <div className="min-h-screen bg-[#FFFBF5] pb-20">
      {/* Breadcrumb */}
      <div className="border-b border-[#EDE2D2] bg-[#FAF3E8]/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 text-xs text-[#8C705F] sm:px-6 lg:px-8">
          <Link to="/" className="hover:text-[#7C2D12]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/shop" className="hover:text-[#7C2D12]">
            Shop
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#7C2D12]"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate font-medium text-[#7C2D12]">{product.name}</span>
        </div>
      </div>

      {/* Product Main Section */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#EDE2D2] bg-[#FAF4EC]">
              <img
                src={assetUrl(product.image)}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
              {product.badge && (
                <span className="absolute left-5 top-5 rounded-full bg-[#D97706] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* Info Panel */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold uppercase tracking-[0.18em] text-[#D97706]">
                {product.category}
              </span>
              <span className="text-[#D6C3AC]">•</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#7C2D12]">
                <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
                {product.rating} ({product.reviews} verified reviews)
              </span>
            </div>

            <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-[#7C2D12] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-1.5 text-base font-medium text-[#8C705F]">{product.subtitle}</p>

            {/* Pricing */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-bold text-[#7C2D12]">
                {formatINR(activeVariant.price)}
              </span>
              {activeVariant.mrp > activeVariant.price && (
                <>
                  <span className="text-lg text-[#9C8272] line-through">
                    {formatINR(activeVariant.mrp)}
                  </span>
                  <span className="rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-semibold text-[#92400E]">
                    Save {discountPct}%
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-[#8C705F]">Inclusive of all taxes</p>

            <p className="mt-5 text-[15px] leading-relaxed text-[#4F3629]">
              {product.description}
            </p>

            {/* Purity Badges */}
            {product.purityNotes?.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {product.purityNotes.map((note) => (
                  <span
                    key={note}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#EDE2D2] bg-white px-3 py-1.5 text-xs font-medium text-[#5C4336]"
                  >
                    <Check className="h-3.5 w-3.5 text-[#D97706]" />
                    {note}
                  </span>
                ))}
              </div>
            )}

            {/* Variants */}
            {variants.length > 0 && (
              <div className="mt-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7C2D12]">
                  Select Pack / Edition
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {variants.map((variant, idx) => {
                    const isSelected = idx === selectedVariantIdx
                    return (
                      <button
                        key={variant.label}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={`rounded-xl border px-4 py-2.5 text-left text-xs transition sm:text-sm ${
                          isSelected
                            ? 'border-[#7C2D12] bg-[#7C2D12] text-[#FFFBF5] shadow-sm'
                            : 'border-[#E6D7C3] bg-white text-[#4A3226] hover:border-[#D97706]'
                        }`}
                      >
                        <span className="block font-semibold">{variant.label}</span>
                        <span
                          className={`text-[11px] ${
                            isSelected ? 'text-[#FDE68A]' : 'text-[#8C705F]'
                          }`}
                        >
                          {formatINR(variant.price)}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Quantity & CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-full border border-[#E6D7C3] bg-white px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[#7C2D12] transition hover:bg-[#FAF3E8]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-8 text-center text-sm font-semibold text-[#3B261C]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[#7C2D12] transition hover:bg-[#FAF3E8]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#7C2D12] px-7 text-sm font-semibold text-white shadow-md shadow-[#7C2D12]/20 transition hover:bg-[#5C1F0C]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart · {formatINR(activeVariant.price * quantity)}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#D97706] bg-[#FEF3C7]/60 px-6 text-sm font-semibold text-[#7C2D12] transition hover:bg-[#D97706] hover:text-white"
              >
                Buy Now
              </button>
            </div>

            {/* Delivery & Origin meta */}
            <div className="mt-7 grid gap-3 rounded-2xl border border-[#EDE2D2] bg-white p-4 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <Truck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#D97706]" />
                <div className="text-xs">
                  <p className="font-semibold text-[#3B261C]">Fast Dispatch</p>
                  <p className="mt-0.5 text-[#8C705F]">Free shipping above ₹999 · 2–5 days</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#D97706]" />
                <div className="text-xs">
                  <p className="font-semibold text-[#3B261C]">Sourced From</p>
                  <p className="mt-0.5 text-[#8C705F]">{product.origin}</p>
                </div>
              </div>
            </div>

            {/* Details tabs */}
            <div className="mt-7 border-t border-[#EDE2D2] pt-6">
              <div className="flex gap-5 border-b border-[#EDE2D2]">
                {[
                  { id: 'included', label: "What's Included" },
                  { id: 'usage', label: 'How to Use' },
                  { id: 'promise', label: 'Purity Guarantee' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`border-b-2 pb-3 text-sm font-semibold transition ${
                      activeTab === tab.id
                        ? 'border-[#D97706] text-[#7C2D12]'
                        : 'border-transparent text-[#8C705F] hover:text-[#7C2D12]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="pt-4 text-sm leading-relaxed text-[#5C4336]">
                {activeTab === 'included' && (
                  <ul className="space-y-2">
                    {(product.includedItems || []).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {activeTab === 'usage' && <p>{product.howToUse}</p>}
                {activeTab === 'promise' && (
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                    <p>
                      Every SETTU RITUALS product is packed fresh in clean, respectful surroundings
                      without synthetic colours, fillers, or harsh chemical fragrances. Damaged in
                      transit? We replace it promptly at zero extra cost.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="mx-auto mt-20 max-w-7xl border-t border-[#EDE2D2] px-4 pt-14 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-[#7C2D12] sm:text-3xl">
          Complete Your Altar
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}
