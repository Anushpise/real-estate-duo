import React, { useEffect } from 'react'
import {
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  Check,
  Compass,
  Layers,
  MapPin,
  Maximize2,
  X,
} from 'lucide-react'
import { PropertyItem } from '../data/content'

interface PropertyModalProps {
  property: PropertyItem | null
  onClose: () => void
  onEnquire: (property: PropertyItem) => void
}

const specIcon = (icon: PropertyItem['specs'][number]['icon']) => {
  switch (icon) {
    case 'bed':
      return <BedDouble className="w-4 h-4 text-[#516B57]" />
    case 'bath':
      return <Bath className="w-4 h-4 text-[#516B57]" />
    case 'area':
      return <Maximize2 className="w-4 h-4 text-[#516B57]" />
    case 'compass':
      return <Compass className="w-4 h-4 text-[#516B57]" />
    case 'layers':
      return <Layers className="w-4 h-4 text-[#516B57]" />
    case 'building':
      return <Building2 className="w-4 h-4 text-[#516B57]" />
  }
}

export const PropertyModal: React.FC<PropertyModalProps> = ({
  property,
  onClose,
  onEnquire,
}) => {
  useEffect(() => {
    if (!property) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [property, onClose])

  if (!property) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#14231B]/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={property.title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#FAF7F2] border border-[#E6DDD0] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close property details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FAF7F2]/92 hover:bg-white text-[#1C3127] flex items-center justify-center shadow-md cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#E7DED0] relative">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#FAF7F2]/95 text-[#1C3127] text-xs font-semibold px-3.5 py-1 shadow-sm">
              {property.badge}
            </span>
            <span className="rounded-full bg-[#1C3127]/90 text-[#F6F1EA] text-xs font-medium px-3.5 py-1">
              {property.status}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C6355]">
                <MapPin className="w-3.5 h-3.5 text-[#516B57]" />
                {property.location} &middot; {property.category}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#1B2822]">
                {property.title}
              </h3>
            </div>
            <div className="sm:text-right shrink-0">
              <span className="text-[11px] uppercase tracking-[0.06em] font-semibold text-[#7A7162] block">
                Indicative Price
              </span>
              <span className="text-2xl font-bold text-[#1C3127]">
                {property.priceLabel}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {property.specs.map((spec) => (
              <div
                key={spec.label}
                className="inline-flex items-center gap-2 rounded-full bg-[#EFE8DC] border border-[#E2D9C9] px-4 py-2 text-sm font-medium text-[#1B2822]"
              >
                {specIcon(spec.icon)}
                <span>{spec.label}</span>
              </div>
            ))}
          </div>

          <p className="text-[15px] leading-[1.7] text-[#4A554F]">
            {property.summary}
          </p>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#7A7162] mb-3">
              Key Highlights
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {property.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-sm text-[#2E3A33]"
                >
                  <span className="w-5 h-5 rounded-full bg-[#E5EFE7] text-[#1C3127] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#E8E0D3] flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#6E6659]">
              Reach out to confirm live availability, pricing &amp; site visit.
            </p>
            <button
              type="button"
              onClick={() => onEnquire(property)}
              className="inline-flex items-center gap-2 rounded-full bg-[#1C3127] hover:bg-[#254033] text-[#F6F1EA] text-sm font-medium px-6 py-3 transition-colors cursor-pointer"
            >
              <span>Enquire About This Property</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
