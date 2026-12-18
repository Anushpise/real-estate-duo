import React, { useRef } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  Compass,
  Home,
  Layers,
  Maximize2,
  RotateCcw,
} from 'lucide-react'
import { PropertyItem } from '../data/content'
import { SectionPill } from './BrandElements'

interface FeaturedPropertiesProps {
  properties: PropertyItem[]
  hasActiveFilter: boolean
  activeFilterLabel: string
  onResetFilters: () => void
  onSelectProperty: (property: PropertyItem) => void
}

const specIcon = (icon: PropertyItem['specs'][number]['icon']) => {
  switch (icon) {
    case 'bed':
      return <BedDouble className="w-3.5 h-3.5 text-[#756C5E]" />
    case 'bath':
      return <Bath className="w-3.5 h-3.5 text-[#756C5E]" />
    case 'area':
      return <Maximize2 className="w-3.5 h-3.5 text-[#756C5E]" />
    case 'compass':
      return <Compass className="w-3.5 h-3.5 text-[#756C5E]" />
    case 'layers':
      return <Layers className="w-3.5 h-3.5 text-[#756C5E]" />
    case 'building':
      return <Building2 className="w-3.5 h-3.5 text-[#756C5E]" />
  }
}

export const FeaturedProperties: React.FC<FeaturedPropertiesProps> = ({
  properties,
  hasActiveFilter,
  activeFilterLabel,
  onResetFilters,
  onSelectProperty,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const amount = Math.min(el.clientWidth * 0.82, 420)
    el.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    })
  }

  return (
    <section id="properties" className="relative py-16 sm:py-24 overflow-hidden">
      {/* Subtle organic shape on right like reference */}
      <div
        className="pointer-events-none absolute top-12 -right-24 w-96 h-96 rounded-full bg-[#EDE4D7]/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-9">
          <div className="space-y-3">
            <SectionPill
              icon={<Home className="w-3.5 h-3.5" />}
              label="Our Properties"
            />
            <h2 className="font-serif text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.015em] font-semibold text-[#1B2822]">
              Featured Properties
            </h2>
            <p className="text-[15px] text-[#555F59]">
              Explore our curated selection of plots, homes, and commercial
              opportunities across Nagpur.
              <span className="ml-2 inline-block text-[11.5px] font-medium px-2.5 py-0.5 rounded-full bg-[#EDE6DA] text-[#6B5D4A]">
                Illustrative Portfolio
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE6DA] hover:bg-[#E2D8C7] text-[#1C3127] text-xs font-semibold px-3.5 py-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear ({activeFilterLabel})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => scroll('left')}
              aria-label="Scroll properties left"
              className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#E0D7C8] hover:border-[#1C3127] text-[#1C3127] flex items-center justify-center transition-all cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              aria-label="Scroll properties right"
              className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#E0D7C8] hover:border-[#1C3127] text-[#1C3127] flex items-center justify-center transition-all cursor-pointer shadow-sm"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Empty filter state */}
        {properties.length === 0 ? (
          <div className="rounded-[28px] bg-[#FAF7F2] border border-[#E7DFD2] p-12 text-center shadow-soft-card">
            <h3 className="font-serif text-2xl font-semibold text-[#1B2822]">
              No exact sample listings match this filter
            </h3>
            <p className="mt-2 text-sm text-[#5B655F] max-w-md mx-auto">
              PropertyWithDuo sources off-market and developer-direct options
              across Nagpur. Reset filters or contact us with your requirements.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-2 rounded-full bg-[#1C3127] text-[#F6F1EA] text-sm font-medium px-6 py-2.5 cursor-pointer"
              >
                <span>Show All Listings</span>
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#1C3127]/25 text-[#1C3127] text-sm font-medium px-6 py-2.5"
              >
                <span>Request Custom Options</span>
              </a>
            </div>
          </div>
        ) : (
          /* Horizontal snap carousel showing 3 crisp cards on desktop matching reference */
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-4 -mx-2 px-2"
          >
            {properties.map((property) => (
              <article
                key={property.id}
                onClick={() => onSelectProperty(property)}
                className="snap-start shrink-0 w-[86%] sm:w-[46%] lg:w-[calc((100%-48px)/3)] group rounded-[26px] bg-[#FAF7F2] border border-[#E9E1D5] overflow-hidden shadow-soft-card transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col"
              >
                {/* Image container */}
                <div className="relative p-2.5 pb-0">
                  <div className="relative overflow-hidden rounded-[20px] aspect-[4/2.8] bg-[#EAE1D3]">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 rounded-full bg-[#FAF7F2]/95 backdrop-blur-sm text-[#1C3127] text-[11.5px] font-semibold px-3 py-1 shadow-sm">
                      {property.badge}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-[20px] leading-snug font-semibold text-[#1B2822] group-hover:text-[#355040] transition-colors">
                      {property.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#6C665B]">
                      {property.location}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#ECE4D8] flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#555F59]">
                      {property.specs.map((spec) => (
                        <span
                          key={spec.label}
                          className="inline-flex items-center gap-1 whitespace-nowrap"
                        >
                          {specIcon(spec.icon)}
                          <span>{spec.label}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <span className="block text-[10.5px] uppercase tracking-[0.06em] font-semibold text-[#7A7265]">
                        Guide Price
                      </span>
                      <span className="text-[19px] font-bold tracking-tight text-[#1B2822]">
                        {property.priceLabel}
                      </span>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-[#1C3127] group-hover:bg-[#2F4E3E] text-[#F6F1EA] flex items-center justify-center transition-all duration-200 group-hover:translate-x-0.5">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
