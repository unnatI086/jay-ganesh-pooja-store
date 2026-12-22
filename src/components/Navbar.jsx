import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, Search, ShoppingBag, Sparkles, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import { formatINR } from '../data/products'
import { assetUrl } from '../utils/assetUrl'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/pooja-kits', label: 'Pooja Kits' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { totalItems, openCart } = useCart()
  const { products } = useProducts()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const searchContainerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setIsSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const quickResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 5)
  }, [products, searchQuery])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const trimmed = searchQuery.trim()
    setIsSearchFocused(false)
    setMobileSearchOpen(false)
    setMobileMenuOpen(false)
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`)
    } else {
      navigate('/shop')
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Subtle announcement strip */}
      <div className="bg-[#7C2D12] text-[#FFFBF5]">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center text-[11.5px] font-medium tracking-wide sm:text-xs">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
          <span>
            Complimentary shipping across India on orders above{' '}
            <strong className="font-semibold text-[#FDE68A]">₹999</strong>
            <span className="hidden sm:inline"> · 100% Pure Temple-Grade Samagri</span>
          </span>
        </div>
      </div>

      {/* Main sticky navbar */}
      <nav
        aria-label="Primary Navigation"
        className={`border-b transition-all duration-200 ${
          isScrolled
            ? 'border-[#E6D7C3] bg-[#FFFBF5]/95 shadow-sm shadow-[#7C2D12]/5 backdrop-blur-md'
            : 'border-[#EDE2D2] bg-[#FFFBF5]/92 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Mobile toggle + Brand */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#EDE2D2] text-[#7C2D12] transition hover:bg-[#FAF3E8] lg:hidden"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link to="/" className="group shrink-0" onClick={() => setMobileMenuOpen(false)}>
              <BrandLogo />
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `relative px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#7C2D12]'
                        : 'text-[#5C4336] hover:text-[#7C2D12]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      <span
                        className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#D97706] transition-all duration-200 ${
                          isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right: Search + Cart */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Desktop Search */}
            <div ref={searchContainerRef} className="relative hidden md:block">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C705F]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  placeholder="Search camphor, brass diya..."
                  aria-label="Search pooja products"
                  className="h-10 w-52 rounded-full border border-[#E6D8C5] bg-white pl-10 pr-8 text-sm text-[#3B261C] placeholder:text-[#9C8272] transition focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/20 xl:w-64"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#8C705F] hover:bg-[#FAF3E8] hover:text-[#7C2D12]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </form>

              {/* Live search dropdown */}
              {isSearchFocused && searchQuery.trim().length > 0 && (
                <div className="animate-fade-in absolute right-0 top-12 z-50 w-80 overflow-hidden rounded-2xl border border-[#E6D8C5] bg-white shadow-xl shadow-[#7C2D12]/10">
                  {quickResults.length > 0 ? (
                    <>
                      <div className="border-b border-[#F3E8D8] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#8C705F]">
                        Matching Essentials
                      </div>
                      <ul className="divide-y divide-[#F6EEE2]">
                        {quickResults.map((product) => (
                          <li key={product.id}>
                            <Link
                              to={`/product/${product.id}`}
                              onClick={() => {
                                setIsSearchFocused(false)
                                setSearchQuery('')
                              }}
                              className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-[#FFFBF5]"
                            >
                              <img
                                src={assetUrl(product.image)}
                                alt={product.name}
                                className="h-11 w-11 shrink-0 rounded-lg border border-[#F0E4D4] object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-[#3B261C]">
                                  {product.name}
                                </p>
                                <p className="text-xs text-[#8C705F]">{product.category}</p>
                              </div>
                              <span className="shrink-0 text-sm font-semibold text-[#7C2D12]">
                                {formatINR(product.price)}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full border-t border-[#F3E8D8] bg-[#FAF3E8]/70 px-4 py-2.5 text-center text-xs font-semibold text-[#7C2D12] transition hover:bg-[#FAF3E8]"
                      >
                        View all results for “{searchQuery.trim()}”
                      </button>
                    </>
                  ) : (
                    <div className="px-4 py-6 text-center text-sm text-[#6E5547]">
                      No items found for “{searchQuery.trim()}”.
                      <Link
                        to="/shop"
                        onClick={() => setIsSearchFocused(false)}
                        className="mt-2 block text-xs font-semibold text-[#D97706] hover:underline"
                      >
                        Browse all pooja items
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile search toggle */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6D8C5] bg-white text-[#7C2D12] transition hover:bg-[#FAF3E8] md:hidden"
              aria-label="Toggle search bar"
            >
              {mobileSearchOpen ? <X className="h-4.5 w-4.5" /> : <Search className="h-4.5 w-4.5" />}
            </button>

            {/* Cart button with live badge */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping cart with ${totalItems} items`}
              className="relative inline-flex h-10 items-center gap-2 rounded-full border border-[#7C2D12]/20 bg-white px-3.5 text-sm font-semibold text-[#7C2D12] shadow-xs transition hover:border-[#7C2D12] hover:bg-[#7C2D12] hover:text-[#FFFBF5]"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              <span className="hidden sm:inline">Cart</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold transition ${
                  totalItems > 0
                    ? 'bg-[#D97706] text-white'
                    : 'bg-[#FAF3E8] text-[#7C2D12]'
                }`}
              >
                {totalItems}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile expandable search */}
        {mobileSearchOpen && (
          <div className="border-t border-[#EDE2D2] bg-[#FFFBF5] px-4 py-3 md:hidden">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C705F]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pooja kits, camphor, brass diya..."
                className="h-10 w-full rounded-full border border-[#E6D8C5] bg-white pl-10 pr-20 text-sm text-[#3B261C] placeholder:text-[#9C8272] focus:border-[#D97706] focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-[#7C2D12] px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile slide-down nav menu */}
        {mobileMenuOpen && (
          <div className="animate-fade-in border-t border-[#EDE2D2] bg-[#FFFBF5] lg:hidden">
            <ul className="space-y-1 px-4 py-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#7C2D12] text-[#FFFBF5]'
                          : 'text-[#4A3226] hover:bg-[#FAF3E8]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
