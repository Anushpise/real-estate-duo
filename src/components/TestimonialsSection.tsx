import React from 'react'
import { ArrowRight, MessageSquareQuote, Star } from 'lucide-react'
import { TESTIMONIALS } from '../data/content'
import { SectionPill } from './BrandElements'

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="relative py-16 sm:py-20 bg-[#F2ECE2]/65 border-t border-[#E8E0D3]/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Header Column matching Havenly reference */}
          <div className="lg:col-span-3 space-y-4">
            <SectionPill
              icon={<MessageSquareQuote className="w-3.5 h-3.5" />}
              label="Testimonials"
            />
            <h2 className="font-serif text-[32px] sm:text-[38px] leading-[1.12] tracking-[-0.015em] font-semibold text-[#1B2822]">
              What Our Clients Say
            </h2>
            <p className="text-[14.5px] leading-[1.6] text-[#555F59]">
              Sample stories showcasing how families and investors work with
              PropertyWithDuo in Nagpur.
            </p>
            <div className="pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#1C3127] hover:bg-[#254033] text-[#F6F1EA] text-sm font-medium px-5 py-2.5 transition-all duration-200 shadow-[0_8px_20px_-8px_rgba(28,49,39,0.5)]"
              >
                <span>Share Your Goal</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right 3 Review Cards */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="rounded-[24px] bg-[#FAF7F2] border border-[#E8E0D3] p-6 shadow-soft-card flex flex-col justify-between min-h-[215px]"
              >
                <div>
                  <span
                    className="block font-serif text-[42px] leading-none text-[#516B57]/45 select-none -mb-2"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <p className="text-[14px] leading-[1.6] text-[#354039]">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECE4D8] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#1C3127] text-[#F6F1EA] text-xs font-semibold flex items-center justify-center shrink-0">
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-[#1B2822] truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#6B6357] truncate">
                        {item.location}
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-0.5 shrink-0"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-[#C9A165] text-[#C9A165]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
