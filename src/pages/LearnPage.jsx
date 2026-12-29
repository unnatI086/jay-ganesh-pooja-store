import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Check, Sparkles } from 'lucide-react'
import { SmallLotusDivider } from '../components/BrandLogo'
import { useProducts } from '../context/ProductContext'
import { assetUrl } from '../utils/assetUrl'

export default function LearnPage() {
  const { poojaKits, products } = useProducts()
  const guides = products.filter((p) => p.howToUse).slice(0, 6)

  return (
    <div className="min-h-screen bg-[#FAF2E6] pb-20">
      {/* Header */}
      <section className="bg-warm-canvas border-b border-[#E6D4BC]">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <SmallLotusDivider className="h-5 w-8" color="#963B20" />
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#963B20]">
            Learn &amp; Grow
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#521810] sm:text-5xl">
            Ritual Guides &amp; Traditional Care
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#5B3A2E]">
            Practical checklists and simple steps to prepare your home altar with clarity,
            devotion, and authentic Indian traditions.
          </p>
        </div>
      </section>

      {/* Complete Kit Checklists */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#963B20]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Samagri Checklists</span>
            </div>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#521810]">
              What You Need for Sacred Occasions
            </h2>
          </div>
          <Link
            to="/pooja-kits"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8E341B] hover:text-[#591C12]"
          >
            Explore Ready Kits
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {poojaKits.map((kit) => (
            <article
              key={kit.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E5D3BC] bg-[#FDF8F0] p-6 shadow-xs"
            >
              <div className="flex items-center gap-4">
                <img
                  src={assetUrl(kit.image)}
                  alt={kit.name}
                  className="h-16 w-16 shrink-0 rounded-xl border border-[#E5D3BC] object-cover"
                />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#521810]">{kit.name}</h3>
                  <p className="text-xs text-[#7B5948]">{kit.subtitle}</p>
                </div>
              </div>

              <ul className="mt-4 grid gap-2 text-sm text-[#4D2E22] sm:grid-cols-2">
                {(kit.includedItems || []).slice(0, 6).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#963B20]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 border-t border-[#EAD9C2] pt-3 text-xs leading-relaxed text-[#6E5042]">
                <strong className="text-[#521810]">How to begin:</strong> {kit.howToUse}
              </p>

              <Link
                to={`/product/${kit.id}`}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E341B] hover:text-[#591C12]"
              >
                View Complete Kit
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Everyday Usage & Care */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#963B20]">
          <Sparkles className="h-3.5 w-3.5 text-[#C29149]" />
          <span>Mindful Practices</span>
        </div>
        <h2 className="mt-1 font-serif text-3xl font-semibold text-[#521810]">
          Using &amp; Caring for Sacred Essentials
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#E5D3BC] bg-[#FDF8F0] p-5"
            >
              <span className="rounded-full bg-[#F3E4CE] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#6E2A16]">
                {item.category}
              </span>
              <h3 className="mt-3 font-serif text-lg font-semibold text-[#521810]">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B3A2E]">{item.howToUse}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
