import React, { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Users,
} from 'lucide-react'
import { COMPANY_INFO, SERVICES } from '../data/content'
import { BrandLogoBadge, SectionPill } from './BrandElements'

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('')
  const [phoneOrEmail, setPhoneOrEmail] = useState('')
  const [interest, setInterest] = useState(SERVICES[0].title)
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phoneOrEmail.trim()) return
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="rounded-[34px] bg-[#FAF7F2] border border-[#E7DFD2] shadow-soft-card p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Company Details */}
            <div className="lg:col-span-5 space-y-6">
              <SectionPill
                icon={<Users className="w-3.5 h-3.5" />}
                label="Get In Touch"
              />

              <h2 className="font-serif text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.015em] font-semibold text-[#1B2822]">
                Let&rsquo;s Find Your Right Property in Nagpur
              </h2>

              <p className="text-[14.5px] leading-[1.65] text-[#555F59]">
                Whether you&rsquo;re a homebuyer, investor, property owner, or
                developer looking to market your project, connect with{' '}
                <strong className="font-semibold text-[#1B2822]">
                  {COMPANY_INFO.name}
                </strong>{' '}
                for personalized guidance.
              </p>

              <div className="space-y-4 pt-2">
                {/* Office */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#EEE7DB] flex items-center justify-center text-[#1C3127] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#7A7061]">
                      Office / Business Location
                    </p>
                    <p className="text-[14.5px] font-medium text-[#1B2822] mt-0.5">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#EEE7DB] flex items-center justify-center text-[#1C3127] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#7A7061]">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[14.5px] font-medium text-[#1C3127] hover:text-[#4F6A56] transition-colors mt-0.5 inline-block break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Social */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#EEE7DB] flex items-center justify-center text-[#1C3127] shrink-0 mt-0.5">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#7A7061]">
                      Instagram &amp; Facebook
                    </p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1B2822]">
                        <Instagram className="w-3.5 h-3.5 text-[#516B57]" />
                        {COMPANY_INFO.socialHandle}
                      </span>
                      <span className="text-[#CBC2B4]">|</span>
                      <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1B2822]">
                        <Facebook className="w-3.5 h-3.5 text-[#516B57]" />
                        {COMPANY_INFO.socialHandle}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact Company Details Card */}
              <div className="rounded-2xl bg-[#F2ECE2] border border-[#E5DDD0] p-4 flex items-center gap-4">
                <BrandLogoBadge
                  className="w-16 h-16 shrink-0"
                  ringClassName="ring-[#C9A165]/70"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs flex-1 min-w-0">
                  <div>
                    <span className="text-[#7A7061] block font-medium">
                      Founders
                    </span>
                    <span className="text-[#1B2822] font-semibold mt-0.5 block">
                      {COMPANY_INFO.founders}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#7A7061] block font-medium">
                      Market Focus
                    </span>
                    <span className="text-[#1B2822] font-semibold mt-0.5 block">
                      {COMPANY_INFO.marketFocus}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[26px] bg-[#F5EFE5] border border-[#E6DDD0] p-6 sm:p-8">
                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#1C3127] text-[#F6F1EA] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#1B2822]">
                      Thank You, {name}!
                    </h3>
                    <p className="text-sm text-[#555F59] max-w-md mx-auto leading-relaxed">
                      Your inquiry for <strong>{interest}</strong> has been
                      recorded in this preview. Before going live, connect this
                      form to your email (<code>{COMPANY_INFO.email}</code>) or
                      WhatsApp Business number.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setName('')
                        setPhoneOrEmail('')
                        setMessage('')
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1C3127] text-[#F6F1EA] text-sm font-medium px-6 py-2.5 cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#1B2822]">
                        Request a Callback
                      </h3>
                      <p className="text-sm text-[#5F6963] mt-1">
                        Share your requirement and budget — we&rsquo;ll curate
                        matching options for you.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold uppercase tracking-[0.05em] text-[#5C5448] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rajesh Deshmukh"
                          className="w-full rounded-xl bg-[#FAF7F2] border border-[#DDD4C5] focus:border-[#1C3127] px-4 py-3 text-sm text-[#1B2822] placeholder:text-[#968E82] focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-reach"
                          className="block text-xs font-semibold uppercase tracking-[0.05em] text-[#5C5448] mb-1.5"
                        >
                          Phone or Email *
                        </label>
                        <input
                          id="contact-reach"
                          type="text"
                          required
                          value={phoneOrEmail}
                          onChange={(e) => setPhoneOrEmail(e.target.value)}
                          placeholder="+91 98XXX XXXXX / email"
                          className="w-full rounded-xl bg-[#FAF7F2] border border-[#DDD4C5] focus:border-[#1C3127] px-4 py-3 text-sm text-[#1B2822] placeholder:text-[#968E82] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold uppercase tracking-[0.05em] text-[#5C5448] mb-1.5"
                      >
                        Looking For
                      </label>
                      <select
                        id="contact-service"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full rounded-xl bg-[#FAF7F2] border border-[#DDD4C5] focus:border-[#1C3127] px-4 py-3 text-sm text-[#1B2822] focus:outline-none transition-colors cursor-pointer"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-msg"
                        className="block text-xs font-semibold uppercase tracking-[0.05em] text-[#5C5448] mb-1.5"
                      >
                        Preferred Location &amp; Budget
                      </label>
                      <textarea
                        id="contact-msg"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="e.g. Looking for a 3 BHK flat or residential plot near Wardha Road / Laxmi Nagar under ₹80 Lakh..."
                        className="w-full rounded-xl bg-[#FAF7F2] border border-[#DDD4C5] focus:border-[#1C3127] px-4 py-3 text-sm text-[#1B2822] placeholder:text-[#968E82] focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1C3127] hover:bg-[#254033] text-[#F6F1EA] text-sm font-medium px-8 py-3.5 transition-all duration-200 cursor-pointer shadow-[0_12px_26px_-10px_rgba(28,49,39,0.5)]"
                    >
                      <span>Send Inquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
