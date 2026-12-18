import React from 'react'
import {
  ArrowRight,
  Handshake,
  Headphones,
  Home,
  ShieldCheck,
} from 'lucide-react'
import { COMPANY_INFO } from '../data/content'
import { SectionPill } from './BrandElements'

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Trusted Consultancy',
    description:
      'Transparent, reliable property options matched to your requirements and budget.',
  },
  {
    icon: Handshake,
    title: 'Developer Network',
    description:
      'Strong ties with infrastructure firms, builders, and leading developers across Nagpur.',
  },
  {
    icon: Headphones,
    title: 'Personalized Assistance',
    description:
      'Dedicated guidance from shortlisting to site visits and final property selection.',
  },
]

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 overflow-hidden"
    >
      {/* Subtle organic cream swirl behind right side */}
      <div
        className="pointer-events-none absolute -top-12 right-0 w-[420px] h-[420px] rounded-full bg-[#EFE7DB]/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Organic Interior Image matching reference */}
          <div className="lg:col-span-5 lg:-ml-16">
            <div className="relative">
              <div className="overflow-hidden rounded-[36px] md:rounded-l-none md:rounded-r-[160px] shadow-soft-card aspect-[4/3] bg-[#EAE1D3]">
                <img
                  src="/images/about-interior.jpg"
                  alt="Warm minimalist living room interior"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              {/* Subtle floating founder pill */}
              <div className="hidden sm:flex items-center gap-3 bg-[#FAF7F2]/95 backdrop-blur-md border border-[#E5DDD0] rounded-2xl px-4 py-3 shadow-soft-card absolute -bottom-5 right-6 lg:right-4">
                <div className="flex -space-x-2">
                  <span className="w-8 h-8 rounded-full bg-[#1C3127] text-[#F6F1EA] text-xs font-semibold flex items-center justify-center ring-2 ring-[#FAF7F2]">
                    GD
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#516B57] text-[#F6F1EA] text-xs font-semibold flex items-center justify-center ring-2 ring-[#FAF7F2]">
                    AW
                  </span>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.06em] font-semibold text-[#7A6F5E]">
                    Founded By
                  </p>
                  <p className="text-xs font-semibold text-[#1B2822]">
                    {COMPANY_INFO.founders}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Middle About Copy */}
          <div className="lg:col-span-4 space-y-5">
            <SectionPill
              icon={<Home className="w-3.5 h-3.5" />}
              label={`About ${COMPANY_INFO.name}`}
            />

            <h2 className="font-serif text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.015em] font-semibold text-[#1B2822]">
              More Than Just Real Estate
            </h2>

            <p className="text-[15px] leading-[1.7] text-[#4B5650]">
              PropertyWithDuo is a real estate consultancy and property
              marketing company based in Nagpur, Maharashtra. We help
              individuals, families, and investors find the right property
              according to their requirements, budget, and investment goals.
            </p>

            <p className="text-[14.5px] leading-[1.7] text-[#58625C]">
              With strong connections with infrastructure companies, builders,
              and developers, we simplify the property-buying journey through
              professional guidance and reliable options.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full bg-[#1C3127] hover:bg-[#254033] text-[#F6F1EA] text-sm font-medium px-6 py-3 transition-all duration-200 shadow-[0_10px_22px_-10px_rgba(28,49,39,0.5)] hover:-translate-y-0.5"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <span className="text-xs font-medium text-[#6C6252] sm:hidden">
                Founded by {COMPANY_INFO.founders}
              </span>
            </div>
          </div>

          {/* Right 3 Vertical Trust Pillars matching reference */}
          <div className="lg:col-span-3 space-y-7 lg:pl-4 lg:border-l border-[#E6DED2]">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div key={pillar.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#EEE7DB] border border-[#E2D9C9] flex items-center justify-center text-[#1C3127] shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.7} />
                  </div>
                  <div>
                    <h3 className="font-sans text-[15.5px] font-semibold text-[#1B2822]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.55] text-[#5B655F]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
