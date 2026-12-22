import { useState } from 'react'
import { CheckCircle2, ChevronDown, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { FAQS } from '../data/products'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Enquiry',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#FFFBF5] pb-20">
      {/* Header */}
      <section className="bg-lotus-subtle border-b border-[#EDE2D2] bg-[#FAF3E8]">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
            Namaste · We’re Here to Help
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#7C2D12] sm:text-5xl">
            Contact Jay Ganesh
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#6E5547]">
            Questions about a samagri list, delivery timing, wedding favours, or bulk temple orders?
            Write to our Pune team anytime.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-4 lg:col-span-5">
            {[
              {
                icon: MapPin,
                title: 'Flagship Samagri Store',
                content: '24, Tulshibaug Heritage Lane, Sadashiv Peth, Pune, Maharashtra 411030',
              },
              {
                icon: Phone,
                title: 'Phone & WhatsApp Support',
                content: '+91 98220 11223',
                href: 'tel:+919822011223',
              },
              {
                icon: Mail,
                title: 'Email Us',
                content: 'namaste@jayganeshsamagri.in',
                href: 'mailto:namaste@jayganeshsamagri.in',
              },
              {
                icon: Clock,
                title: 'Store & Dispatch Hours',
                content: 'Monday – Sunday · 8:30 AM to 8:30 PM IST (Same-day dispatch before 2 PM)',
              },
            ].map(({ icon: Icon, title, content, href }) => (
              <div
                key={title}
                className="flex gap-4 rounded-2xl border border-[#EDE2D2] bg-white p-5"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-serif text-base font-semibold text-[#7C2D12]">{title}</h2>
                  {href ? (
                    <a
                      href={href}
                      className="mt-1 block text-sm text-[#5C4336] transition hover:text-[#D97706]"
                    >
                      {content}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm leading-relaxed text-[#5C4336]">{content}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#EDE2D2] bg-white p-6 shadow-sm sm:p-9">
              {submitted ? (
                <div className="py-12 text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCFCE7] text-[#166534]">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h2 className="mt-5 font-serif text-2xl font-semibold text-[#7C2D12]">
                    Dhanyavaad, {formData.name}!
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6E5547]">
                    We have received your message regarding{' '}
                    <strong className="text-[#7C2D12]">{formData.subject}</strong>. Our team will
                    get back to you within 24 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        subject: 'General Enquiry',
                        message: '',
                      })
                    }}
                    className="mt-6 inline-flex rounded-full border border-[#7C2D12] px-6 py-2.5 text-sm font-semibold text-[#7C2D12] transition hover:bg-[#FAF3E8]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-serif text-2xl font-semibold text-[#7C2D12]">
                    Send Us a Message
                  </h2>
                  <p className="mt-1 text-sm text-[#6E5547]">
                    For custom Pooja Kit lists, temple bulk orders, or order assistance.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-semibold text-[#5C4336]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g., Rohan Kulkarni"
                          className="h-11 w-full rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] px-4 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-semibold text-[#5C4336]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@example.com"
                          className="h-11 w-full rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] px-4 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1.5 block text-xs font-semibold text-[#5C4336]"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98XXXXXXXX"
                          className="h-11 w-full rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] px-4 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="mb-1.5 block text-xs font-semibold text-[#5C4336]"
                        >
                          Enquiry Type
                        </label>
                        <div className="relative flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] px-4 text-sm text-[#3B261C] transition focus-within:border-[#D97706] focus-within:ring-2 focus-within:ring-[#D97706]/20 hover:border-[#D97706]/60">
                          <span className="truncate">{formData.subject}</span>
                          <ChevronDown className="h-4 w-4 shrink-0 text-[#8C705F]" />
                          <select
                            id="contact-subject"
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                          >
                            <option>General Enquiry</option>
                            <option>Custom Pooja Kit List</option>
                            <option>Bulk / Corporate / Wedding Gifting</option>
                            <option>Order Status &amp; Delivery</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-semibold text-[#5C4336]"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Share your ceremony date, samagri needs, or question..."
                        className="w-full resize-none rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] px-4 py-3 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#7C2D12] px-8 text-sm font-semibold text-white shadow-md shadow-[#7C2D12]/20 transition hover:bg-[#5C1F0C]"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="mx-auto mt-20 max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Helpful Answers" title="Frequently Asked Questions" />
        <div className="mt-8 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-[#EDE2D2] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#7C2D12] sm:text-[15px]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4.5 w-4.5 shrink-0 text-[#D97706] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#F4EAE0] px-5 pb-4 pt-3 text-sm leading-relaxed text-[#6E5547]">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
