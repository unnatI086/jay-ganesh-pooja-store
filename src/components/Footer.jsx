import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react'
import BrandLogo from './BrandLogo'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="bg-[#5C1F0C] text-[#F5EBE0]">
      {/* Newsletter strip */}
      <div className="bg-marquee-pattern border-b border-[#FFFBF5]/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FCD34D]">
              Shubh Samagri Bulletin
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#FFFBF5]">
              Receive festival muhurat reminders &amp; seasonal kit releases
            </h3>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/40 bg-[#FFFBF5]/10 px-5 py-3 text-sm font-medium text-[#FDE68A]">
              <Check className="h-4 w-4" />
              Thank you — welcome to the Jay Ganesh parivaar.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
                className="h-11 flex-1 rounded-full border border-[#FFFBF5]/25 bg-[#FFFBF5]/10 px-5 text-sm text-white placeholder:text-[#E7D5C3]/80 focus:border-[#F59E0B] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#D97706] px-6 text-sm font-semibold text-white transition hover:bg-[#B45309]"
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main footer grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* Brand column */}
        <div>
          <Link to="/" className="group inline-block">
            <BrandLogo inverted />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-[#E7D5C3]">
            Bringing pure, temple-grade pooja ingredients, hand-cast brassware, and complete ritual
            kits from sacred towns straight to your home mandir.
          </p>
          <p className="mt-4 font-serif text-sm italic text-[#FCD34D]">
            “Vakratunda Mahakaya Suryakoti Samaprabha”
          </p>
        </div>

        {/* Shop categories */}
        <div>
          <h4 className="font-serif text-base font-semibold text-[#FFFBF5]">Shop Essentials</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-[#E7D5C3]">
            {[
              { label: 'Complete Pooja Kits', to: '/shop?category=Complete+Pooja+Kits' },
              { label: 'Daily Pooja Samagri', to: '/shop?category=Daily+Pooja+Samagri' },
              { label: 'Incense & Dhoop', to: '/shop?category=Incense+%26+Dhoop' },
              { label: 'Brass Diyas & Idols', to: '/shop?category=Brass+Diyas+%26+Idols' },
              { label: 'Ganesh & Diwali Kits', to: '/pooja-kits' },
            ].map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="transition hover:text-[#FCD34D]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Store links */}
        <div>
          <h4 className="font-serif text-base font-semibold text-[#FFFBF5]">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-[#E7D5C3]">
            <li>
              <Link to="/" className="transition hover:text-[#FCD34D]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/shop" className="transition hover:text-[#FCD34D]">
                All Products
              </Link>
            </li>
            <li>
              <Link to="/pooja-kits" className="transition hover:text-[#FCD34D]">
                Curated Pooja Kits
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition hover:text-[#FCD34D]">
                Our Purity Story
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-[#FCD34D]">
                Contact &amp; Bulk Orders
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="font-serif text-base font-semibold text-[#FFFBF5]">Visit or Reach Us</h4>
          <ul className="mt-4 space-y-3 text-sm text-[#E7D5C3]">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
              <span>24, Tulshibaug Heritage Lane, Sadashiv Peth, Pune, Maharashtra 411030</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" />
              <a href="tel:+917863845455" className="transition hover:text-[#FCD34D]">
                +91 78638 45455
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" />
              <a href="mailto:namaste@jayganeshsamagri.in" className="transition hover:text-[#FCD34D]">
                namaste@jayganeshsamagri.in
              </a>
            </li>
          </ul>
          <p className="mt-4 text-xs text-[#D6BEA8]">Mon – Sun: 8:30 AM – 8:30 PM IST</p>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="border-t border-[#FFFBF5]/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-[#D6BEA8] sm:flex-row sm:px-6 lg:px-8">
          <p>© {CURRENT_YEAR} Jay Ganesh Sacred Samagri. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p>Crafted with devotion for Indian homes &amp; temples.</p>
            <span className="text-[#D6BEA8]/40">·</span>
            <Link
              to="/admin"
              className="text-[#D6BEA8]/75 underline-offset-2 transition hover:text-[#FCD34D] hover:underline"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
