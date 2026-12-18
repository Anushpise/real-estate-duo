import React from 'react'
import {
  ArrowRight,
  Building2,
  Compass,
  Home,
  Layers,
  Megaphone,
  TrendingUp,
} from 'lucide-react'
import { SERVICES, ServiceItem } from '../data/content'
import { SectionPill } from './BrandElements'

const iconMap: Record<ServiceItem['icon'], React.FC<{ className?: string }>> = {
  land: Compass,
  home: Home,
  building: Building2,
  trending: TrendingUp,
  megaphone: Megaphone,
}

interface ServicesSectionProps {
  onSelectCategory?: (serviceTitle: string) => void
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectCategory,
}) => {
  return (
    <section
      id="services"
      className="relative py-16 sm:py-20 bg-[#F2ECE2]/75 border-y border-[#E8E0D3]/80 overflow-hidden"
    >
      {/* Subtle decorative curve accent */}
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#E9E0D2]/80 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl space-y-3">
            <SectionPill
              icon={<Layers className="w-3.5 h-3.5" />}
              label="Our Services"
            />
            <h2 className="font-serif text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.015em] font-semibold text-[#1B2822]">
              Tailored Real Estate Solutions
            </h2>
            <p className="text-[15.5px] leading-[1.6] text-[#555F59]">
              From residential plots to developer marketing, we simplify every
              real estate decision in Nagpur and surrounding areas.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C3127] hover:text-[#516B57] transition-colors shrink-0"
          >
            <span>Speak with our duo</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 5 service cards in a refined asymmetric editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = iconMap[service.icon]
            const isDeveloperCard = idx === 4
            return (
              <div
                key={service.id}
                className={`group rounded-[26px] p-6 sm:p-7 transition-all duration-300 border flex flex-col justify-between ${
                  isDeveloperCard
                    ? 'md:col-span-2 lg:col-span-2 bg-[#1C3127] border-[#1C3127] text-[#F6F1EA] shadow-[0_18px_40px_-18px_rgba(28,49,39,0.45)]'
                    : 'bg-[#FAF7F2] border-[#E7DFD2] hover:border-[#CFC4B2] shadow-soft-card hover:-translate-y-1'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                        isDeveloperCard
                          ? 'bg-[#FAF7F2]/12 text-[#E5D7C0]'
                          : 'bg-[#EEE7DB] text-[#1C3127] group-hover:bg-[#1C3127] group-hover:text-[#F6F1EA]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.06em] px-3 py-1 rounded-full ${
                        isDeveloperCard
                          ? 'bg-[#FAF7F2]/12 text-[#E5D7C0]'
                          : 'bg-[#EFE8DC] text-[#6B5D4A]'
                      }`}
                    >
                      {service.tag}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-serif text-[22px] sm:text-[24px] leading-snug font-semibold ${
                      isDeveloperCard ? 'text-[#F6F1EA]' : 'text-[#1B2822]'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`mt-2.5 text-[14.5px] leading-[1.6] ${
                      isDeveloperCard ? 'text-[#D6DDD8]' : 'text-[#4B5650]'
                    }`}
                  >
                    {service.shortDescription}
                  </p>

                  <p
                    className={`mt-2 text-[13.5px] leading-[1.6] ${
                      isDeveloperCard ? 'text-[#B9C5BE]' : 'text-[#66706A]'
                    }`}
                  >
                    {service.details}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-current/10 flex items-center justify-between">
                  {isDeveloperCard ? (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F6F1EA] text-[#1C3127] hover:bg-[#EDE4D5] text-sm font-medium px-5 py-2.5 transition-colors"
                    >
                      <span>Partner With Us</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectCategory?.(service.title)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C3127] hover:text-[#4F6A56] transition-colors cursor-pointer"
                    >
                      <span>View Options</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
