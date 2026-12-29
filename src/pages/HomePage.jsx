import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Heart,
  Landmark,
  Leaf,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react'
import { BotanicalCorner } from '../components/BotanicalDecor'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import { formatINR } from '../data/products'
import { assetUrl } from '../utils/assetUrl'

function RingsIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <circle cx="10.5" cy="15.5" r="5.8" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.5" cy="15.5" r="5.8" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M14 6.5L15.4 8.6L14 10.6L12.6 8.6L14 6.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const OFFERING_CARDS = [
  {
    id: 'pooja-kits',
    title: 'Pooja Kits',
    tagline: 'Complete Kits for Your Devotion',
    image: '/images/settu-pooja-kits.jpg',
    fallbackImage: '/images/pooja-kit-box.jpg',
    to: '/pooja-kits',
    Icon: Landmark,
  },
  {
    id: 'wedding-kits',
    title: 'Wedding Kits',
    tagline: 'Celebrate Love with Sacred Blessings',
    image: '/images/settu-wedding-kits.jpg',
    fallbackImage: '/images/copper-kalash.jpg',
    to: '/shop?category=Complete+Pooja+Kits',
    Icon: RingsIcon,
  },
  {
    id: 'learn-grow',
    title: 'Learn & Grow',
    tagline: 'Wisdom for a Meaningful Life',
    image: '/images/settu-learn-grow.jpg',
    fallbackImage: '/images/havan-samagri.jpg',
    to: '/learn',
    Icon: BookOpen,
  },
  {
    id: 'spiritual-essentials',
    title: 'Spiritual Essentials',
    tagline: 'Small Essentials, Big Positivity',
    image: '/images/settu-spiritual-essentials.jpg',
    fallbackImage: '/images/incense-dhoop.jpg',
    to: '/shop?category=Daily+Pooja+Samagri',
    Icon: Sparkles,
  },
]

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Authentic & Trusted',
    description:
      'Pure temple-grade samagri, solid brassware, and pandit-approved ritual kits sourced from heritage towns across India.',
    Icon: ShieldCheck,
  },
  {
    title: 'Eco-Friendly Packaging',
    description:
      'Thoughtfully packed in plastic-light keepsake boxes, glass apothecary jars, and reusable unbleached cotton pouches.',
    Icon: Leaf,
  },
  {
    title: 'Spiritual Wellbeing',
    description:
      'Lead-free turmeric kumkum, charcoal-free sandalwood incense, and clear checklists for calm, mindful daily worship.',
    Icon: Heart,
  },
]

export default function HomePage() {
  const { addToCart } = useCart()
  const { poojaKits } = useProducts()

  const featuredKitId = poojaKits[0]?.id

  return (
    <div className="bg-[#FAF2E6] text-[#421C14]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-warm-canvas">
        <BotanicalCorner
          color="#C9A276"
          className="pointer-events-none absolute -left-8 bottom-4 z-10 hidden h-64 w-52 opacity-40 lg:block"
        />
        <BotanicalCorner
          color="#C9A276"
          className="pointer-events-none absolute -left-10 -top-6 z-10 hidden h-48 w-40 rotate-[145deg] opacity-30 xl:block"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pb-12 lg:pt-6">
          <div className="relative z-10 max-w-lg py-4 text-center lg:col-span-5 lg:py-10 lg:text-left">
            <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#521810] sm:text-5xl lg:text-[52px]">
              Where Tradition
              <br />
              Meets Inner Peace
            </h1>

            <div className="mx-auto my-5 h-px w-20 bg-[#C29149] lg:mx-0" />

            <p className="mx-auto max-w-sm text-[15.5px] leading-relaxed text-[#523026] lg:mx-0">
              Explore our Pooja Kits, discover timeless wisdom and embrace a more spiritual life.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link
                to="/pooja-kits"
                className="inline-flex items-center gap-2 rounded-full bg-[#9A3D22] px-7 py-3.5 text-sm font-semibold text-[#FDF8F0] shadow-md shadow-[#591C12]/20 transition hover:bg-[#7B2C15] active:scale-[0.98]"
              >
                <span>Explore Our Kits</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full border border-[#8E341B]/45 bg-[#FDF8F0]/80 px-6 py-3.5 text-sm font-semibold text-[#521810] transition hover:border-[#8E341B] hover:bg-white"
              >
                <span>Shop Now</span>
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="temple-arch-frame relative overflow-hidden border-2 border-[#FDF8F0] bg-[#EBD9C1] shadow-xl shadow-[#591C12]/12">
              <img
                src={assetUrl('/images/settu-hero-temple.jpg')}
                alt="Sunlit Indian sandstone temple with glowing brass diya, white flowers, and crimson silk cloth"
                className="aspect-[16/10] w-full object-cover object-center lg:aspect-[16/9.6]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#521810]/15 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORE OUR OFFERINGS */}
      <section className="relative border-t border-[#EAD9C2] bg-[#FAF0E1] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9AE8B]" />
              <h2 className="shrink-0 font-serif text-3xl font-semibold tracking-tight text-[#521810] sm:text-[34px]">
                Explore Our Offerings
              </h2>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9AE8B]" />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OFFERING_CARDS.map((card) => {
              const Icon = card.Icon
              return (
                <Link
                  key={card.id}
                  to={card.to}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5D3BC] bg-[#F5E6D1] shadow-sm shadow-[#591C12]/6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C29149] hover:shadow-lg hover:shadow-[#591C12]/12"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E9D5B9]">
                    <img
                      src={assetUrl(card.image)}
                      onError={(e) => {
                        if (card.fallbackImage) {
                          e.currentTarget.src = assetUrl(card.fallbackImage)
                        }
                      }}
                      alt={card.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="relative -mt-7 flex justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#FDF8F0] bg-[#FAF0E1] text-[#6E2A16] shadow-sm">
                      <Icon className="h-6 w-6 stroke-[1.6]" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-4 pb-5 pt-2 text-center">
                    <h3 className="font-serif text-[19px] font-semibold text-[#521810]">
                      {card.title}
                    </h3>
                    <div className="mt-1.5 flex flex-1 items-center justify-between gap-2">
                      <p className="flex-1 text-left text-[12.5px] leading-snug text-[#5B3A2E] sm:text-center">
                        {card.tagline}
                      </p>
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#8E341B] text-[#FDF8F0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-[#591C12]">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED POOJA KITS — NEW DEDICATED SECTION */}
      <section className="bg-lotus-subtle border-t border-[#E6D4BC] bg-[#FDF8F0] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#963B20]">
              Curated Sacred Boxes
            </p>
            <div className="mt-2 flex items-center justify-center gap-4">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9AE8B]" />
              <h2 className="shrink-0 font-serif text-3xl font-semibold tracking-tight text-[#521810] sm:text-4xl">
                Featured Pooja Kits
              </h2>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9AE8B]" />
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5B3A2E]">
              Complete, pandit-approved ritual kits from our store — pre-measured, neatly packed,
              and ready for auspicious occasions.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {poojaKits.map((kit) => {
              const isHighlighted = kit.id === featuredKitId
              const savings = kit.mrp && kit.mrp > kit.price ? kit.mrp - kit.price : 0

              return (
                <article
                  key={kit.id}
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl bg-white transition-all duration-300 hover:-translate-y-1 ${
                    isHighlighted
                      ? 'border-2 border-[#C29149] shadow-lg shadow-[#963B20]/12 ring-1 ring-[#C29149]/25'
                      : 'border border-[#E5D3BC] shadow-sm shadow-[#591C12]/6 hover:border-[#C29149] hover:shadow-lg hover:shadow-[#591C12]/10'
                  }`}
                >
                  {/* Original Product Image */}
                  <Link
                    to={`/product/${kit.id}`}
                    className="relative block aspect-square overflow-hidden bg-[#F5EAE0]"
                  >
                    <img
                      src={assetUrl(kit.image)}
                      alt={kit.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
                      {isHighlighted && (
                        <span className="rounded-full bg-[#963B20] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FDF8F0] shadow-xs">
                          Featured Kit
                        </span>
                      )}
                      {!isHighlighted && kit.badge && (
                        <span className="rounded-full bg-[#C29149] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-xs">
                          {kit.badge}
                        </span>
                      )}
                      {savings > 0 && (
                        <span className="rounded-full bg-[#FDF8F0]/95 px-2.5 py-1 text-[10px] font-semibold text-[#521810] shadow-xs">
                          Save {formatINR(savings)}
                        </span>
                      )}
                    </div>
                  </Link>

                  {/* Product Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#8E6F5E]">
                      <span>{kit.weight}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#521810]">
                        <Star className="h-3.5 w-3.5 fill-[#C29149] text-[#C29149]" />
                        {kit.rating.toFixed(1)}
                      </span>
                    </div>

                    <Link to={`/product/${kit.id}`} className="mt-1.5 block">
                      <h3 className="font-serif text-lg font-semibold leading-snug text-[#521810] transition-colors group-hover:text-[#963B20]">
                        {kit.name}
                      </h3>
                    </Link>

                    <p className="mt-1 text-xs font-medium text-[#963B20]">{kit.subtitle}</p>
                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#5B3A2E]">
                      {kit.description}
                    </p>

                    <div className="mt-auto pt-4">
                      <div className="flex items-baseline gap-2 border-t border-[#F0E2CF] pt-3.5">
                        <span className="text-xl font-bold text-[#521810]">
                          {formatINR(kit.price)}
                        </span>
                        {kit.mrp > kit.price && (
                          <span className="text-xs text-[#9C8272] line-through">
                            {formatINR(kit.mrp)}
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        <Link
                          to={`/product/${kit.id}`}
                          className={`inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition ${
                            isHighlighted
                              ? 'bg-[#963B20] text-[#FDF8F0] hover:bg-[#7B2C15]'
                              : 'border border-[#8E341B]/45 bg-[#FAF2E6] text-[#521810] hover:bg-[#963B20] hover:text-[#FDF8F0]'
                          }`}
                        >
                          View Details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => addToCart(kit, 1, kit.variants?.[0])}
                          aria-label={`Add ${kit.name} to cart`}
                          title="Add to Cart"
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5D3BC] bg-white text-[#521810] transition hover:border-[#963B20] hover:bg-[#FAF2E6]"
                        >
                          <ShoppingBag className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/pooja-kits"
              className="inline-flex items-center gap-2 rounded-full bg-[#521810] px-8 py-3.5 text-sm font-semibold text-[#FDF8F0] shadow-md shadow-[#521810]/15 transition hover:bg-[#963B20]"
            >
              Explore All Pooja Kits
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. ABOUT SETTU RITUALS */}
      <section className="relative overflow-hidden border-t border-[#E6D4BC] bg-[#F5E7D2]">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-full lg:block lg:w-[56%]">
          <img
            src={assetUrl('/images/settu-about-lotus.jpg')}
            onError={(e) => {
              e.currentTarget.src = assetUrl('/images/brass-ganesh.jpg')
            }}
            alt="Serene white lotus blossom and antique brass temple bell"
            className="h-full w-full object-cover object-right opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5E7D2] via-[#F5E7D2]/82 to-transparent" />
        </div>

        <BotanicalCorner
          color="#C9A276"
          className="pointer-events-none absolute -left-8 -top-6 h-48 w-40 rotate-[110deg] opacity-35"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#521810] sm:text-4xl">
              Settu Rituals – A Journey of Faith, Knowledge &amp; Care
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#523026]">
              We bring together the essence of Indian traditions and modern convenience — offering
              authentic pooja kits, spiritual knowledge and mindful living essentials sourced
              directly from heritage towns and artisans across India.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#6E5042]">
              Every offering is hand-packed fresh in small batches without synthetic colours,
              charcoal, or harsh fillers — helping your daily prayers feel serene and authentic.
            </p>

            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#8E341B]/55 bg-[#FDF8F0]/80 px-6 py-2.5 text-sm font-semibold text-[#521810] backdrop-blur-xs transition hover:border-[#8E341B] hover:bg-[#963B20] hover:text-[#FDF8F0]"
            >
              <span>Know More About Us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="border-t border-[#E6D4BC] bg-[#FAF2E6] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#963B20]">
              Our Promise
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#521810]">
              Why Choose Us
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="flex flex-col items-center rounded-2xl border border-[#E5D3BC] bg-[#FDF8F0] p-7 text-center shadow-xs transition hover:border-[#C29149] hover:shadow-md hover:shadow-[#591C12]/8"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E5D3BC] bg-[#F5E6D1] text-[#8E341B]">
                  <Icon className="h-6.5 w-6.5 stroke-[1.6]" />
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#521810]">{title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5B3A2E]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
