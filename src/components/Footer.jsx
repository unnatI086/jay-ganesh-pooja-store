import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, MapPin, Phone, Sparkles } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { MandalaCorner } from './BotanicalDecor'

const CURRENT_YEAR = new Date().getFullYear()

function SocialIcon({ label, href, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F3DEC0]/55 text-[#FDF6EC] transition hover:border-[#FDF6EC] hover:bg-[#FDF6EC]/15"
    >
      {children}
    </a>
  )
}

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
    <footer className="text-[#F5E8D6]">
      {/* STAY INSPIRED TERRACOTTA BAND — matching reference */}
      <div className="relative overflow-hidden bg-[#9B3B1E]">
        <MandalaCorner className="pointer-events-none absolute -bottom-2 -left-2 h-28 w-28" />
        <MandalaCorner className="pointer-events-none absolute -bottom-2 -right-2 h-28 w-28 -scale-x-100" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:px-8">
          {/* Left: Stay Inspired */}
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F3DEC0]/45 text-[#F3DEC0]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#FDF6EC]">Stay Inspired</h3>
              <p className="text-xs text-[#F3DEC0]/90">
                Get spiritual insights, rituals and more.
              </p>
            </div>
          </div>

          {/* Center: Pill newsletter form */}
          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F3DEC0]/45 bg-[#591C12]/40 px-5 py-2.5 text-sm font-medium text-[#FDF6EC]">
              <Check className="h-4 w-4 text-[#E5C896]" />
              Thank you — welcome to the SETTU RITUALS community.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-md items-center overflow-hidden rounded-full bg-[#FDF8F0] p-1 shadow-sm"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for Stay Inspired newsletter"
                className="h-10 flex-1 bg-transparent px-4 text-sm text-[#421C14] placeholder:text-[#8E6F5E] focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 shrink-0 rounded-full bg-[#591C12] px-6 text-xs font-semibold text-[#FDF8F0] transition hover:bg-[#43130B] sm:text-sm"
              >
                Subscribe
              </button>
            </form>
          )}

          {/* Right: Follow Us social circles */}
          <div className="flex items-center gap-2.5">
            <span className="mr-1 text-xs font-medium text-[#F3DEC0]">Follow Us</span>
            <SocialIcon label="YouTube" href="#youtube">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M21.8 8.001a2.75 2.75 0 0 0-1.94-1.95C18.15 5.6 12 5.6 12 5.6s-6.15 0-7.86.45A2.75 2.75 0 0 0 2.2 8C1.75 9.72 1.75 12 1.75 12s0 2.28.45 4a2.75 2.75 0 0 0 1.94 1.95c1.71.45 7.86.45 7.86.45s6.15 0 7.86-.45a2.75 2.75 0 0 0 1.94-1.95c.45-1.72.45-4 .45-4s0-2.28-.45-4ZM9.9 14.7V9.3l5.1 2.7-5.1 2.7Z" />
              </svg>
            </SocialIcon>
            <SocialIcon label="Instagram" href="#instagram">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="3.8" />
                <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </SocialIcon>
            <SocialIcon label="Pinterest" href="#pinterest">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M12.04 2C6.51 2 3.5 5.67 3.5 9.65c0 1.85.99 4.16 2.57 4.89.24.11.37.06.42-.16.05-.17.26-1.05.36-1.46.03-.13.02-.25-.09-.38-.52-.63-.94-1.78-.94-2.85 0-2.75 2.09-5.41 5.65-5.41 3.08 0 5.23 2.1 5.23 5.1 0 3.39-1.71 5.74-3.93 5.74-1.23 0-2.15-1.01-1.85-2.25.35-1.49 1.04-3.1 1.04-4.18 0-.96-.52-1.77-1.59-1.77-1.26 0-2.28 1.3-2.28 3.04 0 1.11.38 1.86.38 1.86l-1.51 6.38c-.45 1.9-.07 4.23-.03 4.46.02.14.19.17.27.07.11-.15 1.56-1.93 2.05-3.71.14-.5.8-3.1.8-3.1.42.8 1.64 1.47 2.94 1.47 3.86 0 6.48-3.52 6.48-8.23C20.5 5.45 17.07 2 12.04 2Z" />
              </svg>
            </SocialIcon>
          </div>
        </div>
      </div>

      {/* Deep Maroon Main Footer */}
      <div className="bg-[#4D170E]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {/* Brand Column */}
          <div>
            <Link to="/" className="group inline-block">
              <BrandLogo inverted />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#E7D4BC]">
              Authentic pooja kits, spiritual wisdom, and mindful living essentials crafted with
              devotion for modern Indian homes.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#FDF6EC]">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm text-[#E7D4BC]">
              <li><Link to="/" className="transition hover:text-[#E5C896]">Home</Link></li>
              <li><Link to="/pooja-kits" className="transition hover:text-[#E5C896]">Pooja Kits</Link></li>
              <li><Link to="/learn" className="transition hover:text-[#E5C896]">Learn &amp; Grow</Link></li>
              <li><Link to="/about" className="transition hover:text-[#E5C896]">About Us</Link></li>
              <li><Link to="/shop" className="transition hover:text-[#E5C896]">Shop All</Link></li>
              <li><Link to="/contact" className="transition hover:text-[#E5C896]">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#FDF6EC]">Shop Categories</h4>
            <ul className="mt-4 space-y-2 text-sm text-[#E7D4BC]">
              <li>
                <Link to="/shop?category=Daily+Pooja+Samagri" className="transition hover:text-[#E5C896]">
                  Daily Pooja Samagri
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Incense+%26+Dhoop" className="transition hover:text-[#E5C896]">
                  Incense &amp; Dhoop
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Brass+Diyas+%26+Idols" className="transition hover:text-[#E5C896]">
                  Brass Diyas &amp; Idols
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Complete+Pooja+Kits" className="transition hover:text-[#E5C896]">
                  Complete Pooja Kits
                </Link>
              </li>
            </ul>
          </div>

          {/* Existing real store contact info */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#FDF6EC]">Visit or Reach Us</h4>
            <ul className="mt-4 space-y-3 text-sm text-[#E7D4BC]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C896]" />
                <span>24, Tulshibaug Heritage Lane, Sadashiv Peth, Pune, Maharashtra 411030</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E5C896]" />
                <a href="tel:+917863845455" className="transition hover:text-[#E5C896]">
                  +91 78638 45455
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-[#D5BE9F]">Mon – Sun: 8:30 AM – 8:30 PM IST</p>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="border-t border-[#FDF6EC]/12">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-[#D5BE9F] sm:flex-row sm:px-6 lg:px-8">
            <p>© {CURRENT_YEAR} SETTU RITUALS. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <p>Tradition • Knowledge • Wellness</p>
              <span className="text-[#D5BE9F]/40">·</span>
              <Link
                to="/admin"
                className="text-[#D5BE9F]/80 underline-offset-2 transition hover:text-[#E5C896] hover:underline"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
