import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ArrowRight, Menu, Search, ShoppingCart, User, X } from 'lucide-react'
import BrandLogo, { SmallLotusDivider } from './BrandLogo'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import { formatINR } from '../data/products'
import { assetUrl } from '../utils/assetUrl'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/pooja-kits', label: 'Pooja Kits' },
  { to: '/learn', label: 'Learn' },
  { to: '/about', label: 'About' },
  { to: '/shop', label: 'Shop' },
]

export default function Navbar() {
  const { totalItems, openCart } = useCart()
  const { products } = useProducts()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const searchPanelRef = useRef(null)
  const searchInputRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [searchOpen])

  useEffect(() => {
    const handleOutside = (event) => {
      if (searchPanelRef.current && !searchPanelRef.current.contains(event.target)) {
        setSearchOpen(false)
      }
    }
    const handleKey = (event) => {
      if (event.key === 'Escape') setSearchOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    window.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      window.removeEventListener('keydown', handleKey)
    }
  }, [])

  const quickResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
      .slice(0, 5)
  }, [products, searchQuery])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const trimmed = searchQuery.trim()
    setSearchOpen(false)
    setMobileMenuOpen(false)
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`)
    } else {
      navigate('/shop')
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Announcement Bar matching reference */}
      <div className="bg-[#963B20] text-[#FAF2E6]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-[11.5px] font-medium tracking-wide sm:px-6 sm:text-xs lg:px-8">
          <div className="flex items-center gap-2">
            <SmallLotusDivider className="h-3.5 w-5 shrink-0" color="#F3DEC0" />
            <span>Tradition</span>
            <span className="text-[#E5C896]/70">•</span>
            <span>Knowledge</span>
            <span className="text-[#E5C896]/70">•</span>
            <span>Wellness</span>
          </div>

          <Link
            to="/about"
            className="hidden items-center gap-1.5 text-[#FDF6EC]/95 underline-offset-4 transition hover:text-[#F3DEC0] hover:underline sm:inline-flex"
          >
            <span>Join our journey towards a more mindful life</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Main sticky header */}
      <nav
        aria-label="Primary Navigation"
        className={`relative border-b transition-all duration-200 ${
          isScrolled
            ? 'border-[#DFCBB0] bg-[#FAF2E6]/96 shadow-sm shadow-[#591C12]/8 backdrop-blur-md'
            : 'border-[#E9D7BF] bg-[#FBF4E9]'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Mobile toggle + SETTU RITUALS Lotus Logo */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4D0B6] text-[#591C12] transition hover:bg-[#F3E4CE] lg:hidden"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link to="/" className="group shrink-0" onClick={() => setMobileMenuOpen(false)}>
              <BrandLogo />
            </Link>
          </div>

          {/* Center: Exact Reference Navigation Links */}
          <ul className="hidden items-center gap-2 lg:flex xl:gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `relative px-3 py-2 text-[15px] font-medium transition-colors ${
                      isActive ? 'text-[#591C12]' : 'text-[#5B3A2E] hover:text-[#963B20]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      <span
                        className={`absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#963B20] transition-all duration-200 ${
                          isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right: Minimal Search, Account & Cart Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#591C12] transition hover:bg-[#EFE0C9] hover:text-[#963B20]"
            >
              {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5 stroke-[1.75]" />}
            </button>

            <Link
              to="/admin"
              aria-label="Account and Admin Portal"
              title="Account / Admin"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#591C12] transition hover:bg-[#EFE0C9] hover:text-[#963B20]"
            >
              <User className="h-5 w-5 stroke-[1.75]" />
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping cart with ${totalItems} items`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#591C12] transition hover:bg-[#EFE0C9] hover:text-[#963B20]"
            >
              <ShoppingCart className="h-5 w-5 stroke-[1.75]" />
              {totalItems > 0 && (
                <span className="absolute right-0.5 top-0.5 inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#963B20] px-1 text-[10px] font-bold text-[#FDF8F0] shadow-xs">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Sleek expandable search bar overlay */}
        {searchOpen && (
          <div
            ref={searchPanelRef}
            className="animate-fade-in absolute inset-x-0 top-full z-50 border-b border-[#E4D0B6] bg-[#FDF8F0] shadow-lg shadow-[#591C12]/10"
          >
            <div className="mx-auto max-w-2xl px-4 py-4 sm:px-6">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E6F5E]" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pooja kits, kumkum, brass diya, camphor..."
                  aria-label="Search SETTU RITUALS catalog"
                  className="h-11 w-full rounded-full border border-[#DEC9AE] bg-white pl-11 pr-24 text-sm text-[#421C14] placeholder:text-[#9A7E6D] focus:border-[#963B20] focus:outline-none focus:ring-2 focus:ring-[#963B20]/15"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-[#963B20] px-4 py-1.5 text-xs font-semibold text-[#FDF8F0] transition hover:bg-[#7B2C15]"
                >
                  Search
                </button>
              </form>

              {searchQuery.trim().length > 0 && (
                <div className="mt-3 overflow-hidden rounded-2xl border border-[#E9D7BF] bg-white">
                  {quickResults.length > 0 ? (
                    <>
                      <ul className="divide-y divide-[#F4EAE0]">
                        {quickResults.map((product) => (
                          <li key={product.id}>
                            <Link
                              to={`/product/${product.id}`}
                              onClick={() => {
                                setSearchOpen(false)
                                setSearchQuery('')
                              }}
                              className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-[#FAF2E6]"
                            >
                              <img
                                src={assetUrl(product.image)}
                                alt={product.name}
                                className="h-11 w-11 shrink-0 rounded-lg border border-[#E9D7BF] object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate font-serif text-sm font-semibold text-[#421C14]">
                                  {product.name}
                                </p>
                                <p className="text-xs text-[#8E6F5E]">{product.category}</p>
                              </div>
                              <span className="shrink-0 text-sm font-semibold text-[#591C12]">
                                {formatINR(product.price)}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full border-t border-[#F4EAE0] bg-[#FAF2E6] px-4 py-2 text-center text-xs font-semibold text-[#591C12] transition hover:bg-[#F3E4CE]"
                      >
                        View all results for “{searchQuery.trim()}”
                      </button>
                    </>
                  ) : (
                    <div className="px-4 py-5 text-center text-sm text-[#6E5042]">
                      No items found for “{searchQuery.trim()}”.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile slide-down nav menu */}
        {mobileMenuOpen && (
          <div className="animate-fade-in border-t border-[#E9D7BF] bg-[#FAF2E6] lg:hidden">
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
                          ? 'bg-[#963B20] text-[#FDF8F0]'
                          : 'text-[#4F2D21] hover:bg-[#F3E4CE]'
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
