import { Link } from 'react-router-dom'
import { Check, Gift, ShoppingBag, Sparkles, Star } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import { formatINR } from '../data/products'
import { assetUrl } from '../utils/assetUrl'

export default function PoojaKitsPage() {
  const { addToCart } = useCart()
  const { poojaKits } = useProducts()

  return (
    <div className="min-h-screen bg-[#FFFBF5] pb-20">
      {/* Header */}
      <section className="bg-lotus-subtle border-b border-[#EDE2D2] bg-[#FAF3E8]">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/30 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#7C2D12]">
            <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
            Pandit-Approved Curations
          </div>
          <h1 className="mt-4 font-serif text-4xl font-bold text-[#7C2D12] sm:text-5xl">
            Complete Pooja Kits
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#6E5547]">
            Skip the last-minute market run. Each SETTU RITUALS kit arrives pre-measured, freshly
            sealed, and accompanied by a printed step-by-step ritual checklist.
          </p>
        </div>
      </section>

      {/* Kit Showcase Cards */}
      <section className="mx-auto max-w-7xl space-y-10 px-4 pt-12 sm:px-6 lg:px-8">
        {poojaKits.map((kit, index) => {
          const isReversed = index % 2 === 1
          const savings = kit.mrp - kit.price

          return (
            <article
              key={kit.id}
              className="overflow-hidden rounded-3xl border border-[#EDE2D2] bg-white shadow-sm transition hover:shadow-lg hover:shadow-[#7C2D12]/6"
            >
              <div className="grid items-stretch lg:grid-cols-12">
                <div
                  className={`relative aspect-square bg-[#FAF4EC] lg:col-span-5 lg:aspect-auto ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={assetUrl(kit.image)}
                    alt={kit.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#D97706] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                      {kit.badge}
                    </span>
                    {savings > 0 && (
                      <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#7C2D12]">
                        Save {formatINR(savings)}
                      </span>
                    )}
                  </div>
                </div>

                <div
                  className={`flex flex-col p-6 sm:p-9 lg:col-span-7 ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold uppercase tracking-widest text-[#D97706]">
                      {kit.weight}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#7C2D12]">
                      <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
                      {kit.rating} ({kit.reviews} devotees)
                    </span>
                  </div>

                  <Link to={`/product/${kit.id}`}>
                    <h2 className="mt-2 font-serif text-2xl font-semibold text-[#7C2D12] transition hover:text-[#800020] sm:text-3xl">
                      {kit.name}
                    </h2>
                  </Link>
                  <p className="mt-1 text-sm font-medium text-[#9A7D6A]">{kit.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C4336] sm:text-[15px]">
                    {kit.description}
                  </p>

                  {/* What's Inside checklist */}
                  <div className="mt-5 rounded-2xl border border-[#F0E4D4] bg-[#FFFBF5] p-4 sm:p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#7C2D12]">
                      What’s Inside the Box
                    </p>
                    <ul className="mt-3 grid gap-2 text-sm text-[#4A3226] sm:grid-cols-2">
                      {kit.includedItems.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price & Actions */}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-2xl font-bold text-[#7C2D12]">
                          {formatINR(kit.price)}
                        </span>
                        {kit.mrp > kit.price && (
                          <span className="text-sm text-[#9C8272] line-through">
                            {formatINR(kit.mrp)}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#8C705F]">
                        Available in {kit.variants.length} curated editions
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <Link
                        to={`/product/${kit.id}`}
                        className="inline-flex h-11 items-center rounded-full border border-[#E6D7C3] px-5 text-sm font-semibold text-[#7C2D12] transition hover:bg-[#FAF3E8]"
                      >
                        Choose Edition
                      </Link>
                      <button
                        type="button"
                        onClick={() => addToCart(kit, 1, kit.variants?.[0], { openDrawer: true })}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#7C2D12] px-6 text-sm font-semibold text-white transition hover:bg-[#5C1F0C]"
                      >
                        <ShoppingBag className="h-4 w-4" />
                        Add Kit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </section>

      {/* Gift Hamper Banner */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#EDE2D2] bg-[#FAF3E8] px-6 py-12 text-center sm:px-10">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#D97706]">
            <Gift className="h-6 w-6" />
          </span>
          <SectionHeader
            className="mt-4"
            title="Need a Custom Festival or Griha Pravesh Kit?"
            subtitle="Tell us your priest’s samagri list or gifting budget and our Pune team will hand-pack custom maroon-and-gold boxes with a personalised greeting card."
          />
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center rounded-full bg-[#7C2D12] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#5C1F0C]"
          >
            Enquire for Custom Kits
          </Link>
        </div>
      </section>
    </div>
  )
}
