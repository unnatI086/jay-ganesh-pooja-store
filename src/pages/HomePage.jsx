import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Boxes,
  Flame,
  Leaf,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react'
import ProductCard from '../components/ProductCard'
import SectionHeader from '../components/SectionHeader'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import { assetUrl } from '../utils/assetUrl'
import {
  CATEGORIES,
  TESTIMONIALS,
  TRUST_PILLARS,
  formatINR,
} from '../data/products'

const PILLAR_ICONS = [Leaf, PackageCheck, Truck, Boxes]

export default function HomePage() {
  const { addToCart } = useCart()
  const { products, poojaKits } = useProducts()
  const bestsellers = [...products]
    .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
    .slice(0, 8)
  const displayCategories = CATEGORIES.filter((c) => c.id !== 'all')
  const heroKit = poojaKits[0]

  return (
    <div className="bg-[#FFFBF5]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#EDE2D2] bg-[#FAF3E8]">
        <div className="absolute inset-0">
          <img
            src={assetUrl('/images/hero-pooja.jpg')}
            alt="Traditional Indian pooja essentials with glowing brass diyas, marigold flowers, kumkum, haldi, and sandalwood"
            className="h-full w-full object-cover object-[72%_center] sm:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFFBF5] via-[#FFFBF5]/92 to-[#FFFBF5]/25 sm:via-[#FFFBF5]/85 md:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFFBF5]/60 via-transparent to-transparent md:hidden" />
        </div>

        <div className="relative mx-auto flex min-h-[540px] max-w-7xl items-center px-4 py-16 sm:min-h-[600px] sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/30 bg-[#FFFBF5]/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#7C2D12] shadow-xs backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              <span>Pure Temple-Grade Samagri</span>
            </div>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#7C2D12] sm:text-5xl lg:text-[56px]">
              Sacred Purity for Every{' '}
              <span className="italic text-[#800020]">Prayer</span> &amp; Ritual
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#4F3629] sm:text-lg">
              Bring home unadulterated kumkum, Mysore sandalwood incense, Bhimseni camphor,
              hand-cast brass diyas, and thoughtfully curated Pooja Kits delivered fresh across
              India.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/pooja-kits"
                className="inline-flex items-center gap-2 rounded-full bg-[#7C2D12] px-7 py-3.5 text-sm font-semibold text-[#FFFBF5] shadow-md shadow-[#7C2D12]/25 transition hover:bg-[#5C1F0C] active:scale-[0.98]"
              >
                Shop Pooja Kits
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full border border-[#7C2D12]/30 bg-[#FFFBF5]/90 px-7 py-3.5 text-sm font-semibold text-[#7C2D12] backdrop-blur-xs transition hover:border-[#7C2D12] hover:bg-white"
              >
                Browse All Items
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#7C2D12]/12 pt-6 text-sm">
              <div className="flex items-center gap-2 text-[#4F3629]">
                <ShieldCheck className="h-4.5 w-4.5 text-[#D97706]" />
                <span className="font-medium">100% Pure Ingredients</span>
              </div>
              <div className="flex items-center gap-2 text-[#4F3629]">
                <Star className="h-4.5 w-4.5 fill-[#D97706] text-[#D97706]" />
                <span className="font-medium">4.9/5 · 12,000+ Homes</span>
              </div>
              <div className="flex items-center gap-2 text-[#4F3629]">
                <Award className="h-4.5 w-4.5 text-[#D97706]" />
                <span className="font-medium">Same-Day Dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            align="left"
            eyebrow="Collections"
            title="Shop by Category"
            subtitle="Everything needed for serene daily aarti, festive celebrations, and sacred home rituals."
          />
          <Link
            to="/shop"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#7C2D12] transition hover:text-[#D97706]"
          >
            View All {products.length} Items
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {displayCategories.map((category) => {
            const count = products.filter((p) => p.category === category.id).length
            return (
              <Link
                key={category.id}
                to={`/shop?category=${encodeURIComponent(category.id)}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#EDE2D2] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D97706]/50 hover:shadow-lg hover:shadow-[#7C2D12]/8"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF4EC]">
                  <img
                    src={assetUrl(category.image)}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#7C2D12] shadow-xs">
                    {count} items
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-lg font-semibold text-[#7C2D12] transition-colors group-hover:text-[#800020]">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#6E5547]">
                    {category.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#D97706] group-hover:gap-1.5">
                    Explore Collection
                    <ArrowRight className="h-3.5 w-3.5 transition-all" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* BESTSELLERS ROW */}
      <section className="border-y border-[#EDE2D2] bg-[#FAF3E8]/55 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Most Loved"
            title="Bestsellers"
            subtitle="Choose your preferred weight or size directly on any card — cherished by thousands of families for daily prayers."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-[#7C2D12] bg-white px-7 py-3 text-sm font-semibold text-[#7C2D12] transition hover:bg-[#7C2D12] hover:text-[#FFFBF5]"
            >
              Browse All {products.length} Pooja Essentials
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE JAY GANESH */}
      <section className="bg-lotus-subtle border-b border-[#EDE2D2] bg-[#FFFBF5] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Sacred Promise"
            title="Why Choose Jay Ganesh"
            subtitle="Every offering placed in your home altar deserves purity, completeness, and timely care."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index] || Leaf
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#EDE2D2] bg-white p-6 transition hover:border-[#D97706]/45 hover:shadow-md hover:shadow-[#7C2D12]/6"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
                    <Icon className="h-5.5 w-5.5" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#7C2D12]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6E5547]">
                    {pillar.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FEATURED POOJA KIT SPOTLIGHT */}
      {heroKit && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="overflow-hidden rounded-3xl border border-[#E6D7C3] bg-white shadow-lg shadow-[#7C2D12]/6">
            <div className="grid items-center lg:grid-cols-2">
              <div className="relative aspect-square overflow-hidden bg-[#FAF4EC] lg:aspect-auto lg:h-full">
                <img
                  src={assetUrl(heroKit.image)}
                  alt={heroKit.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-5 top-5 rounded-full bg-[#D97706] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm">
                  Save {formatINR(heroKit.mrp - heroKit.price)} · Complete Kit
                </span>
              </div>

              <div className="p-7 sm:p-10 lg:p-14">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
                  <Flame className="h-4 w-4" />
                  Signature Ritual Box
                </div>

                <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#7C2D12] sm:text-4xl">
                  {heroKit.name}
                </h2>
                <p className="mt-4 text-[15.5px] leading-relaxed text-[#5C4336]">
                  {heroKit.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-[#4A3226] sm:grid-cols-2">
                  {heroKit.includedItems.slice(0, 6).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#F0E4D4] pt-6">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-[#7C2D12]">
                        {formatINR(heroKit.price)}
                      </span>
                      <span className="text-sm text-[#9C8272] line-through">
                        {formatINR(heroKit.mrp)}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#166534]">
                      Free shipping on orders above ₹999
                    </p>
                  </div>

                  <div className="ml-auto flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => addToCart(heroKit, 1, heroKit.variants?.[0], { openDrawer: true })}
                      className="inline-flex items-center gap-2 rounded-full bg-[#7C2D12] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5C1F0C]"
                    >
                      Add Kit to Cart
                    </button>
                    <Link
                      to="/pooja-kits"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D7C3] px-5 py-3 text-sm font-semibold text-[#7C2D12] transition hover:bg-[#FAF3E8]"
                    >
                      All 4 Kits
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <SectionHeader
          eyebrow="From Our Community"
          title="Words from Devotees Across India"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col rounded-2xl border border-[#EDE2D2] bg-white p-6 shadow-xs"
            >
              <div className="flex items-center gap-0.5 text-[#D97706]">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#D97706]" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-[#4A3226]">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center justify-between border-t border-[#F4EAE0] pt-4">
                <div>
                  <p className="font-serif text-sm font-semibold text-[#7C2D12]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#8C705F]">{review.city}</p>
                </div>
                <span className="rounded-full bg-[#FAF3E8] px-2.5 py-1 text-[10.5px] font-medium text-[#7C2D12]">
                  Verified Buyer
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* BULK & TEMPLE ORDERS CALLOUT */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="bg-marquee-pattern relative overflow-hidden rounded-3xl bg-[#7C2D12] px-7 py-12 text-center text-[#FFFBF5] sm:px-12 lg:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FCD34D]">
            Weddings · Temples · Festive Corporate Gifting
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-semibold sm:text-4xl">
            Planning a Grand Pooja or Auspicious Gift Hamper?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#F2E4D6] sm:text-base">
            We custom-pack brass diya hampers, Ganesh kits, and pure havan samagri in bulk for
            Griha Pravesh, weddings, temple trusts, and Diwali celebrations.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#D97706] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#B45309]"
            >
              Request Bulk Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/pooja-kits"
              className="inline-flex items-center gap-2 rounded-full border border-[#FFFBF5]/35 px-7 py-3 text-sm font-semibold text-[#FFFBF5] transition hover:bg-[#FFFBF5]/10"
            >
              Shop Pooja Kits
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
