import React, { useState } from 'react'
import { ArrowRight, Check, Facebook, Instagram, Mail } from 'lucide-react'
import { COMPANY_INFO, SERVICES } from '../data/content'
import { BotanicalLeafCorner, BrandLogoBadge } from './BrandElements'

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="relative bg-[#162A21] text-[#E9E6DF] pt-20 pb-8 overflow-hidden">
      {/* Curved top cream-to-forest wave matching reference */}
      <div className="pointer-events-none absolute inset-x-0 -top-[1px] leading-none">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-[36px] sm:h-[52px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H1440V18C1240 62 960 72 640 42C360 16 140 24 0 46V0Z"
            fill="#F6F1EA"
          />
        </svg>
      </div>

      {/* Subtle botanical leaf silhouettes in bottom corners matching reference */}
      <BotanicalLeafCorner className="pointer-events-none absolute bottom-0 left-0 w-44 h-44 text-[#6B8D76]" />
      <BotanicalLeafCorner
        flip
        className="pointer-events-none absolute bottom-0 right-0 w-44 h-44 text-[#6B8D76]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F6F1EA]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3.5 text-[#F6F1EA] group">
              <BrandLogoBadge
                className="w-14 h-14 transition-transform duration-300 group-hover:scale-105"
                ringClassName="ring-[#D5B582]/70"
              />
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-semibold tracking-tight leading-none">
                  PropertyWith<span className="text-[#D5B582]">_</span>Duo
                </span>
                <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D5B582]">
                  Buy &bull; Sell &bull; Invest
                </span>
                <span className="mt-0.5 text-[11.5px] italic text-[#C6CFC9]">
                  Your Property Partner
                </span>
              </div>
            </a>

            <p className="text-[14px] leading-[1.65] text-[#C6CFC9] max-w-[290px]">
              Your trusted real estate consultancy &amp; property marketing
              partner in Nagpur, Maharashtra.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="#contact"
                aria-label="PropertyWithDuo on Instagram"
                className="w-9 h-9 rounded-full bg-[#F6F1EA]/10 hover:bg-[#F6F1EA]/20 flex items-center justify-center text-[#F6F1EA] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="PropertyWithDuo on Facebook"
                className="w-9 h-9 rounded-full bg-[#F6F1EA]/10 hover:bg-[#F6F1EA]/20 flex items-center justify-center text-[#F6F1EA] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                aria-label="Email PropertyWithDuo"
                className="w-9 h-9 rounded-full bg-[#F6F1EA]/10 hover:bg-[#F6F1EA]/20 flex items-center justify-center text-[#F6F1EA] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-[#F6F1EA] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-[13.5px] text-[#C6CFC9]">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Properties', href: '#properties' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-[#F6F1EA] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services / Property Types */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold text-[#F6F1EA] mb-4">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-[13.5px] text-[#C6CFC9]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-[#F6F1EA] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold text-[#F6F1EA]">
              Subscribe for Property Updates
            </h4>
            <p className="text-[13px] leading-relaxed text-[#C6CFC9]">
              Get new residential plots, curated homes &amp; Nagpur real estate
              insights.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="pt-1 flex items-center rounded-full bg-[#F6F1EA]/12 border border-[#F6F1EA]/15 p-1.5 pl-4"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 min-w-0 bg-transparent text-[13px] text-[#F6F1EA] placeholder:text-[#A9B5AE] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="w-9 h-9 rounded-full bg-[#EDE5D8] hover:bg-[#F6F1EA] text-[#162A21] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                {subscribed ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-[#C7D6CB]">
                Thanks for subscribing!
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#AAB7AF]">
          <p>
            &copy; 2026 {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="text-center">
            {COMPANY_INFO.address} &middot; {COMPANY_INFO.founders}
          </p>
          <div className="flex items-center gap-5">
            <a href="#contact" className="hover:text-[#F6F1EA] transition-colors">
              Privacy Policy
            </a>
            <a href="#contact" className="hover:text-[#F6F1EA] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
