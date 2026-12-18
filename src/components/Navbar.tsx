import React, { useState, useEffect } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { BrandLogoBadge } from './BrandElements'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Properties', href: '#properties' },
  { label: 'Contact', href: '#contact' },
]

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('Home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const sections = NAV_LINKS.map((l) => ({
        label: l.label,
        el: document.querySelector(l.href) as HTMLElement | null,
      }))
      const scrollPos = window.scrollY + 140
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i].el
        if (el && el.offsetTop <= scrollPos) {
          setActive(sections[i].label)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F6F1EA]/92 backdrop-blur-md shadow-[0_6px_28px_-14px_rgba(27,40,34,0.18)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="flex items-center gap-3 text-[#1B2822] group shrink-0"
        >
          <BrandLogoBadge className="w-10 h-10 sm:w-11 sm:h-11 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg sm:text-[21px] font-semibold tracking-tight text-[#1B2822]">
              PropertyWith<span className="text-[#9E7B42]">_</span>Duo
            </span>
            <span className="hidden sm:block mt-1 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#7A6A4E]">
              Buy &bull; Sell &bull; Invest
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.label
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActive(link.label)}
                className={`relative text-[14.5px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#1B2822]'
                    : 'text-[#39453E] hover:text-[#1B2822]'
                }`}
              >
                {link.label}
                <span
                  className={`block h-[1.5px] bg-[#1C3127] transition-all duration-300 mt-0.5 ${
                    isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href="#properties"
            className="inline-flex items-center gap-2 rounded-full bg-[#1C3127] hover:bg-[#254033] text-[#F6F1EA] text-sm font-medium px-5 py-2.5 transition-all duration-200 shadow-[0_8px_20px_-8px_rgba(28,49,39,0.55)] hover:-translate-y-0.5"
          >
            <span>Browse Properties</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF7F2]/85 border border-[#E3DACB] text-[#1C3127]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden mx-4 mt-3 rounded-3xl bg-[#FAF7F2] border border-[#E3DACB] shadow-floating-bar p-5 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                setActive(link.label)
                setMobileOpen(false)
              }}
              className={`px-3 py-2 rounded-xl text-[15px] font-medium transition-colors ${
                active === link.label
                  ? 'bg-[#EFE8DC] text-[#1C3127]'
                  : 'text-[#39453E] hover:bg-[#EFE8DC]/60'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#properties"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#1C3127] text-[#F6F1EA] text-sm font-medium px-5 py-3"
          >
            <span>Browse Properties</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  )
}
