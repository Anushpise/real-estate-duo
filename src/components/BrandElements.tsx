import React from 'react'

export const BrandLogoBadge: React.FC<{
  className?: string
  ringClassName?: string
}> = ({ className = 'w-11 h-11', ringClassName = 'ring-[#C9A165]/55' }) => (
  <span
    className={`relative inline-flex shrink-0 overflow-hidden rounded-full bg-[#0A0A0A] ring-1 ${ringClassName} shadow-[0_6px_18px_-8px_rgba(0,0,0,0.45)] ${className}`}
  >
    <img
      src="/images/logo.jpg"
      alt="PropertyWith_Duo — Buy, Sell, Invest — Your Property Partner"
      className="w-full h-full object-cover scale-[1.03]"
    />
  </span>
)

export const HouseLogoMark: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M5 17.5L18 6.5L31 17.5"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 15V28.5C9 29.0523 9.44772 29.5 10 29.5H26C26.5523 29.5 27 29.0523 27 28.5V15"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.5 29.5V21.5C14.5 20.9477 14.9477 20.5 15.5 20.5H20.5C21.0523 20.5 21.5 20.9477 21.5 21.5V29.5"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18 11.5L18 15.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      opacity="0.6"
    />
  </svg>
)

export const SectionPill: React.FC<{
  icon: React.ReactNode
  label: string
}> = ({ icon, label }) => (
  <div className="inline-flex items-center gap-2 rounded-full bg-[#EFE8DC] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#5C5346] border border-[#E3DACB]/80">
    <span className="text-[#9A7E56] flex items-center">{icon}</span>
    <span>{label}</span>
  </div>
)

export const BotanicalLeafCorner: React.FC<{
  className?: string
  flip?: boolean
}> = ({ className = '', flip = false }) => (
  <svg
    viewBox="0 0 220 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    <path
      d="M10 215C25 140 65 80 140 35C110 100 80 155 45 215"
      stroke="currentColor"
      strokeWidth="1.6"
      opacity="0.4"
    />
    <path
      d="M36 168C5 150 2 115 26 98C46 116 48 145 36 168Z"
      fill="currentColor"
      opacity="0.22"
    />
    <path
      d="M66 125C36 98 38 62 66 48C86 72 82 102 66 125Z"
      fill="currentColor"
      opacity="0.18"
    />
    <path
      d="M108 88C92 52 104 20 135 12C146 42 132 72 108 88Z"
      fill="currentColor"
      opacity="0.16"
    />
    <path
      d="M84 150C115 142 146 118 164 88C128 88 96 112 84 150Z"
      fill="currentColor"
      opacity="0.18"
    />
    <path
      d="M58 196C95 190 132 168 158 138C120 136 80 158 58 196Z"
      fill="currentColor"
      opacity="0.2"
    />
  </svg>
)
