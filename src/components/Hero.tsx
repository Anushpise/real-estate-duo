import React from 'react'
import {
  ArrowRight,
  ChevronDown,
  Home,
  MapPin,
  Search,
  Tag,
  MessageSquare,
} from 'lucide-react'
import {
  BUDGET_RANGES,
  NAGPUR_LOCATIONS,
  PROPERTY_TYPES,
  PropertyCategory,
} from '../data/content'
import { SectionPill } from './BrandElements'

interface HeroProps {
  selectedLocation: string
  selectedType: 'All Types' | PropertyCategory
  selectedBudget: string
  onLocationChange: (value: string) => void
  onTypeChange: (value: 'All Types' | PropertyCategory) => void
  onBudgetChange: (value: string) => void
  onSearch: () => void
}

export const Hero: React.FC<HeroProps> = ({
  selectedLocation,
  selectedType,
  selectedBudget,
  onLocationChange,
  onTypeChange,
  onBudgetChange,
  onSearch,
}) => {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch()
  }

  return (
    <section
      id="home"
      className="relative pt-20 md:pt-24 overflow-visible"
    >
      {/* Hero Banner Container */}
      <div className="relative min-h-[590px] sm:min-h-[620px] lg:min-h-[650px] flex items-center overflow-hidden">
        {/* Background Photo */}
        <img
          src="/images/hero-villa.jpg"
          alt="Luxury modern villa in Nagpur golden hour"
          className="absolute inset-0 w-full h-full object-cover object-center lg:object-[62%_center]"
        />

        {/* Warm cream editorial overlay fading from left to transparent on right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(246,241,234,0.97) 0%, rgba(246,241,234,0.92) 34%, rgba(246,241,234,0.58) 54%, rgba(246,241,234,0.08) 78%, rgba(27,40,34,0.12) 100%)',
          }}
        />
        {/* Gentle top fade for navbar legibility */}
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background:
              'linear-gradient(180deg, rgba(246,241,234,0.78) 0%, rgba(246,241,234,0) 100%)',
          }}
        />

        {/* Decorative delicate circular line arc on the far left like reference */}
        <svg
          viewBox="0 0 260 440"
          fill="none"
          className="hidden lg:block pointer-events-none absolute -left-8 top-1/2 -translate-y-1/2 w-[220px] h-[400px] text-[#5B564C]/20"
          aria-hidden="true"
        >
          <circle
            cx="40"
            cy="220"
            r="175"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>

        {/* Subtle botanical corner leaf right edge */}
        <div
          className="pointer-events-none absolute -bottom-16 -right-12 w-72 h-72 rounded-full bg-[#1C3127]/25 blur-3xl"
          aria-hidden="true"
        />

        {/* Curved bottom transition matching Havenly reference */}
        <div className="pointer-events-none absolute inset-x-0 -bottom-[1px] z-10 leading-none">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-[54px] sm:h-[78px] lg:h-[96px]"
            preserveAspectRatio="none"
          >
            <path
              d="M0 32C280 96 640 110 1040 86C1220 75 1350 48 1440 18V120H0V32Z"
              fill="#F6F1EA"
            />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full pb-28 sm:pb-32 pt-8 sm:pt-10">
          <div className="max-w-[560px]">
            <SectionPill
              icon={<Home className="w-3.5 h-3.5" />}
              label="Nagpur · Buy • Sell • Invest"
            />

            <h1 className="mt-5 font-serif text-[44px] sm:text-[58px] lg:text-[66px] leading-[1.06] tracking-[-0.02em] font-semibold text-[#1B2822]">
              Discover Your
              <br />
              Perfect{' '}
              <span className="text-[#4F6A56] font-semibold">Home</span>
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.6] text-[#3B4740] max-w-[430px]">
              Residential plots, premium homes, commercial spaces &amp;
              investment opportunities across Nagpur, Maharashtra.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#properties"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1C3127] hover:bg-[#254033] text-[#F6F1EA] text-[14.5px] font-medium px-6 py-3.5 transition-all duration-200 shadow-[0_12px_28px_-10px_rgba(28,49,39,0.55)] hover:-translate-y-0.5"
              >
                <span>Browse Properties</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#F6F1EA]/70 hover:bg-[#FAF7F2] backdrop-blur-md border border-[#1C3127]/20 text-[#1C3127] text-[14.5px] font-medium px-5 py-3.5 transition-all duration-200"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#1C3127]/10">
                  <MessageSquare className="w-3.5 h-3.5" />
                </span>
                <span>Book Consultation</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Search Bar overlapping the hero curve */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 -mt-14 sm:-mt-16">
        <form
          onSubmit={handleFormSubmit}
          className="rounded-[28px] sm:rounded-full bg-[#FAF7F2] border border-[#E7DFD2] shadow-floating-bar p-3 sm:pl-6 sm:pr-3 sm:py-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] items-center gap-3 lg:gap-0"
        >
          {/* Location */}
          <div className="flex items-center gap-3 px-3 py-2 lg:py-1.5 lg:border-r border-[#E4DCD0]">
            <div className="w-9 h-9 rounded-full bg-[#EFE8DC] flex items-center justify-center text-[#1C3127] shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <label
                htmlFor="hero-location"
                className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6B726D]"
              >
                Location
              </label>
              <div className="relative flex items-center">
                <select
                  id="hero-location"
                  value={selectedLocation}
                  onChange={(e) => onLocationChange(e.target.value)}
                  className="search-select w-full bg-transparent text-[14px] font-medium text-[#1B2822] pr-6 focus:outline-none cursor-pointer truncate"
                >
                  {NAGPUR_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5A645E] pointer-events-none absolute right-0" />
              </div>
            </div>
          </div>

          {/* Property Type */}
          <div className="flex items-center gap-3 px-3 py-2 lg:py-1.5 lg:pl-5 lg:border-r border-[#E4DCD0]">
            <div className="w-9 h-9 rounded-full bg-[#EFE8DC] flex items-center justify-center text-[#1C3127] shrink-0">
              <Home className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <label
                htmlFor="hero-type"
                className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6B726D]"
              >
                Property Type
              </label>
              <div className="relative flex items-center">
                <select
                  id="hero-type"
                  value={selectedType}
                  onChange={(e) =>
                    onTypeChange(e.target.value as 'All Types' | PropertyCategory)
                  }
                  className="search-select w-full bg-transparent text-[14px] font-medium text-[#1B2822] pr-6 focus:outline-none cursor-pointer truncate"
                >
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5A645E] pointer-events-none absolute right-0" />
              </div>
            </div>
          </div>

          {/* Price Range */}
          <div className="flex items-center gap-3 px-3 py-2 lg:py-1.5 lg:pl-5 lg:pr-4">
            <div className="w-9 h-9 rounded-full bg-[#EFE8DC] flex items-center justify-center text-[#1C3127] shrink-0">
              <Tag className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <label
                htmlFor="hero-budget"
                className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6B726D]"
              >
                Budget Range
              </label>
              <div className="relative flex items-center">
                <select
                  id="hero-budget"
                  value={selectedBudget}
                  onChange={(e) => onBudgetChange(e.target.value)}
                  className="search-select w-full bg-transparent text-[14px] font-medium text-[#1B2822] pr-6 focus:outline-none cursor-pointer truncate"
                >
                  {BUDGET_RANGES.map((range) => (
                    <option key={range.label} value={range.label}>
                      {range.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5A645E] pointer-events-none absolute right-0" />
              </div>
            </div>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="w-full sm:w-auto lg:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1C3127] hover:bg-[#254033] text-[#F6F1EA] text-[14.5px] font-medium px-8 py-3.5 transition-all duration-200 cursor-pointer shadow-[0_10px_22px_-10px_rgba(28,49,39,0.5)]"
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>
        </form>
      </div>
    </section>
  )
}
