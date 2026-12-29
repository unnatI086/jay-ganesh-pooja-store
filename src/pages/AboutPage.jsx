import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Leaf, MapPin, ShieldCheck } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { assetUrl } from '../utils/assetUrl'

const SOURCING_TOWNS = [
  {
    town: 'Kannauj, Uttar Pradesh',
    craft: 'Natural Attar, Gulabjal & Loban Dhoop',
    detail: 'Small-batch steam-distilled rose water and charcoal-free temple flower dhoop.',
  },
  {
    town: 'Kumbakonam, Tamil Nadu',
    craft: 'Lost-Wax Antique Brass Murtis',
    detail: 'Heirloom Lord Ganesha idols cast by fifth-generation sthapati families.',
  },
  {
    town: 'Erode & Nashik',
    craft: 'High-Curcumin Haldi & Pure Kumkum',
    detail: 'Sun-dried turmeric roots stone-ground into skin-safe crimson kumkum.',
  },
  {
    town: 'Varanasi & Moradabad',
    craft: 'Hammered Copper Kalash & Aarti Thalis',
    detail: 'Traditional hand-etched solid brass plates, ghantis, and mangal kalash.',
  },
  {
    town: 'Haridwar & Rishikesh',
    craft: '21-Herb Vedic Havan Samagri',
    detail: 'Aromatic sun-dried herbs, resins, and dried rose petals packed weekly.',
  },
  {
    town: 'Saurashtra, Gujarat',
    craft: 'Cultured A2 Gir Cow Bilona Ghee',
    detail: 'Slow-churned golden ghee that burns with a calm, soot-free jyoti flame.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFFBF5] pb-20">
      {/* Hero Story */}
      <section className="bg-lotus-subtle border-b border-[#EDE2D2] bg-[#FAF3E8]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
              Our Heritage &amp; Purity Story
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-[#7C2D12] sm:text-5xl">
              Bringing Temple-Town Sanctity to Modern Homes
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C4336]">
              SETTU RITUALS began with a simple observation: finding genuinely pure kumkum,
              unadulterated havan herbs, and charcoal-free sandalwood incense shouldn’t require
              searching across crowded markets or settling for dyed synthetic packets.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5C4336]">
              Rooted in Pune’s traditional pooja lane heritage, we partner directly with farming
              cooperatives, women-led self-help groups, and master brass artisans so every morning
              aarti feels serene, authentic, and deeply connected to tradition.
            </p>
            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#7C2D12] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#5C1F0C]"
            >
              Explore Our Essentials
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#EDE2D2] bg-white shadow-lg shadow-[#7C2D12]/8">
            <img
              src={assetUrl('/images/brass-ganesh.jpg')}
              alt="Handcrafted antique brass Lord Ganesha idol with marigold flowers"
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Three Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Leaf,
              title: 'Zero Synthetic Fillers',
              desc: 'No chemical red dyes in kumkum, no sawdust in havan samagri, and zero charcoal or phthalate dips in our sandalwood incense.',
            },
            {
              icon: ShieldCheck,
              title: 'Respectful Handling',
              desc: 'All sacred items are stored and hand-packed in clean, vegetarian, dedicated spaces mindful of traditional sanctity.',
            },
            {
              icon: Heart,
              title: 'Artisan Livelihoods',
              desc: 'Fair direct sourcing helps preserve centuries-old brass casting, hand-rolling agarbatti, and natural tilak crafts across India.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-[#EDE2D2] bg-white p-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#7C2D12]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6E5547]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sacred Sourcing Map Grid */}
      <section className="border-y border-[#EDE2D2] bg-[#FAF3E8]/60 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Direct Provenance"
            title="Sourced from India’s Sacred Towns"
            subtitle="We go directly to the regions celebrated for each offering’s authentic craft."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOURCING_TOWNS.map((item) => (
              <div
                key={item.town}
                className="rounded-2xl border border-[#EDE2D2] bg-white p-6 transition hover:border-[#D97706]/50"
              >
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D97706]">
                  <MapPin className="h-3.5 w-3.5" />
                  {item.town}
                </div>
                <h3 className="mt-2 font-serif text-lg font-semibold text-[#7C2D12]">
                  {item.craft}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6E5547]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
