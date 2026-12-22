import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ShoppingBag, Sparkles, Star } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatINR } from '../data/products'
import { assetUrl } from '../utils/assetUrl'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const variants = product.variants?.length
    ? product.variants
    : [{ label: product.weight || 'Standard', price: product.price, mrp: product.mrp }]

  const [selectedIdx, setSelectedIdx] = useState(0)
  const [justAdded, setJustAdded] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)

  const activeVariant = variants[selectedIdx] || variants[0]
  const activePrice = activeVariant.price
  const activeMrp = activeVariant.mrp || activePrice

  const discountPct =
    activeMrp > activePrice ? Math.round(((activeMrp - activePrice) / activeMrp) * 100) : 0

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1, activeVariant)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1200)
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EDE2D2] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D97706]/45 hover:shadow-lg hover:shadow-[#7C2D12]/8">
      {/* Product image / graceful placeholder */}
      <Link
        to={`/product/${product.id}`}
        className="relative block aspect-square overflow-hidden bg-[#FAF4EC]"
      >
        {product.image && !imgFailed ? (
          <img
            src={assetUrl(product.image)}
            alt={`${product.name} (${activeVariant.label})`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="bg-lotus-subtle flex h-full w-full flex-col items-center justify-center px-4 text-center text-[#9A7D6A]">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FEF3C7] text-[#D97706]">
              <Sparkles className="h-6 w-6" />
            </span>
            <span className="mt-2 font-serif text-sm font-medium text-[#7C2D12]">
              {product.category}
            </span>
          </div>
        )}

        {/* Top badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          {product.stockStatus === 'Out of Stock' ? (
            <span className="rounded-full bg-[#3B261C]/90 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-[#FFFBF5] shadow-sm">
              Out of Stock
            </span>
          ) : (
            <>
              {product.badge && (
                <span className="rounded-full bg-[#D97706] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-white shadow-sm">
                  {product.badge}
                </span>
              )}
              {discountPct > 0 && (
                <span className="rounded-full bg-white/95 px-2 py-1 text-[10.5px] font-semibold text-[#7C2D12] shadow-sm backdrop-blur-xs">
                  -{discountPct}%
                </span>
              )}
            </>
          )}
        </div>
      </Link>

      {/* Product body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex max-w-[75%] truncate rounded-full bg-[#FAF3E8] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#7C2D12]">
            {product.category}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#7C2D12]">
            <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="mt-2.5 block">
          <h3 className="font-serif text-[17px] font-semibold leading-snug text-[#3B261C] transition-colors group-hover:text-[#7C2D12]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 line-clamp-1 text-[12.5px] text-[#6E5547]">{product.subtitle}</p>

        {/* Interactive Weight / Size Options */}
        <div className="mt-3.5" role="group" aria-label={`Select size or weight for ${product.name}`}>
          <div className="flex flex-wrap gap-1.5">
            {variants.map((variant, idx) => {
              const isSelected = idx === selectedIdx
              return (
                <button
                  key={variant.label}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-pressed={isSelected}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                    isSelected
                      ? 'border-[#7C2D12] bg-[#7C2D12] text-[#FFFBF5] shadow-xs'
                      : 'border-[#E6D7C3] bg-[#FFFBF5] text-[#5C4336] hover:border-[#D97706] hover:text-[#7C2D12]'
                  }`}
                >
                  {variant.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Dynamic Price & Add to Cart Button */}
        <div className="mt-auto flex flex-col gap-3 border-t border-[#F4EAE0] pt-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-baseline gap-2 sm:flex-col sm:gap-0">
            <span className="text-lg font-bold tracking-tight text-[#7C2D12]">
              {formatINR(activePrice)}
            </span>
            {activeMrp > activePrice && (
              <span className="text-xs text-[#9C8272] line-through">
                {formatINR(activeMrp)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={product.stockStatus === 'Out of Stock'}
            onClick={handleAdd}
            className={`inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-all duration-200 ${
              product.stockStatus === 'Out of Stock'
                ? 'cursor-not-allowed bg-[#EDE2D2] text-[#8C705F]'
                : justAdded
                ? 'bg-[#166534] text-white'
                : 'bg-[#7C2D12] text-[#FFFBF5] hover:bg-[#5C1F0C] active:scale-95'
            }`}
          >
            {product.stockStatus === 'Out of Stock' ? (
              'Sold Out'
            ) : justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Added!
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
