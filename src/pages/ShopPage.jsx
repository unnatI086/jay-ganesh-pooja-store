import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../context/ProductContext'
import { CATEGORIES, formatINR } from '../data/products'

const SORT_OPTIONS = [
  { id: 'popularity', label: 'Popularity' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'rating', label: 'Top Rated' },
]

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-250', label: 'Under ₹250' },
  { id: '250-999', label: '₹250 – ₹999' },
  { id: 'above-1000', label: '₹1,000 & Above' },
]

export default function ShopPage() {
  const { products } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'all'
  const queryParam = searchParams.get('q') || ''

  const [sortBy, setSortBy] = useState('popularity')
  const [priceRange, setPriceRange] = useState('all')

  const effectiveQuery = queryParam

  const setCategory = (categoryId) => {
    const next = new URLSearchParams(searchParams)
    if (categoryId === 'all') {
      next.delete('category')
    } else {
      next.set('category', categoryId)
    }
    setSearchParams(next, { replace: true })
  }

  const handleQueryChange = (value) => {
    const next = new URLSearchParams(searchParams)
    if (value) {
      next.set('q', value)
    } else {
      next.delete('q')
    }
    setSearchParams(next, { replace: true })
  }

  const clearAllFilters = () => {
    setPriceRange('all')
    setSortBy('popularity')
    setSearchParams({}, { replace: true })
  }

  const filteredProducts = useMemo(() => {
    const q = effectiveQuery.trim().toLowerCase()

    const list = products.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false
      }
      if (priceRange === 'under-250' && product.price >= 250) return false
      if (priceRange === '250-999' && (product.price < 250 || product.price > 999)) return false
      if (priceRange === 'above-1000' && product.price < 1000) return false

      if (q) {
        const haystack = [
          product.name,
          product.subtitle,
          product.category,
          product.description,
          ...(product.includedItems || []),
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(q)
      }
      return true
    })

    const sorted = [...list]
    if (sortBy === 'popularity') sorted.sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    return sorted
  }, [products, activeCategory, priceRange, effectiveQuery, sortBy])

  const hasActiveFilters =
    activeCategory !== 'all' || priceRange !== 'all' || effectiveQuery.trim().length > 0

  return (
    <div className="min-h-screen bg-[#FFFBF5] pb-20">
      {/* Header Banner */}
      <section className="bg-lotus-subtle border-b border-[#EDE2D2] bg-[#FAF3E8]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
            SETTU RITUALS Store
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#7C2D12] sm:text-4xl">
            {activeCategory === 'all' ? 'All Pooja Essentials' : activeCategory}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E5547] sm:text-base">
            Pure temple-grade samagri, brass diyas, charcoal-free incense, and curated kits —
            hand-packed fresh in small batches.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Category chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id
            const count =
              category.id === 'all'
                ? products.length
                : products.filter((p) => p.category === category.id).length
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setCategory(category.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isSelected
                    ? 'border-[#7C2D12] bg-[#7C2D12] text-[#FFFBF5] shadow-xs'
                    : 'border-[#E6D7C3] bg-white text-[#5C4336] hover:border-[#D97706] hover:text-[#7C2D12]'
                }`}
              >
                <span>{category.shortName}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isSelected ? 'bg-white/20 text-[#FFFBF5]' : 'bg-[#FAF3E8] text-[#8C705F]'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Filter & Sort toolbar */}
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#EDE2D2] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Search input */}
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C705F]" />
            <input
              type="text"
              value={effectiveQuery}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Filter items by name or herb..."
              className="h-10 w-full rounded-full border border-[#E6D8C5] bg-[#FFFBF5] pl-10 pr-8 text-sm text-[#3B261C] placeholder:text-[#9C8272] focus:border-[#D97706] focus:outline-none"
            />
            {effectiveQuery && (
              <button
                type="button"
                onClick={() => handleQueryChange('')}
                aria-label="Clear filter text"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#8C705F] hover:text-[#7C2D12]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C705F]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Filter:</span>
            </div>

            <div className="relative inline-flex h-10 items-center justify-between gap-2 rounded-full border border-[#E6D8C5] bg-[#FFFBF5] px-4 text-xs font-medium text-[#3B261C] transition focus-within:border-[#D97706] focus-within:ring-2 focus-within:ring-[#D97706]/20 hover:border-[#D97706]/60">
              <span className="whitespace-nowrap">
                {PRICE_RANGES.find((r) => r.id === priceRange)?.label}
              </span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#8C705F]" />
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                aria-label="Filter by price range"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              >
                {PRICE_RANGES.map((range) => (
                  <option key={range.id} value={range.id}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative inline-flex h-10 items-center justify-between gap-2 rounded-full border border-[#E6D8C5] bg-[#FFFBF5] px-4 text-xs font-medium text-[#3B261C] transition focus-within:border-[#D97706] focus-within:ring-2 focus-within:ring-[#D97706]/20 hover:border-[#D97706]/60">
              <span className="whitespace-nowrap">
                Sort: {SORT_OPTIONS.find((o) => o.id === sortBy)?.label}
              </span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#8C705F]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    Sort: {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Result count & active pills */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-[#6E5547]">
          <p>
            Showing <strong className="text-[#7C2D12]">{filteredProducts.length}</strong> of{' '}
            {products.length} sacred essentials
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 rounded-full bg-[#FAF3E8] px-3 py-1 text-xs font-semibold text-[#7C2D12] transition hover:bg-[#F3E8D8]"
            >
              <X className="h-3.5 w-3.5" />
              Clear all filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-[#D9C5AD] bg-white px-6 py-16 text-center">
            <p className="font-serif text-2xl font-semibold text-[#7C2D12]">
              No matching pooja items found
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#6E5547]">
              We couldn’t find products matching{' '}
              {effectiveQuery ? `“${effectiveQuery}”` : 'your selected filters'}. Try resetting
              filters to explore our full range.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#7C2D12] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5C1F0C]"
            >
              View All Essentials
            </button>
            <p className="mt-4 text-xs text-[#9C8272]">
              Free shipping automatically applies on orders above {formatINR(999)}.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
