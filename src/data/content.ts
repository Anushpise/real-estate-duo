export type PropertyCategory =
  | 'Residential Plots'
  | 'Residential Properties'
  | 'Commercial Properties'
  | 'Real Estate Investment'

export interface PropertyItem {
  id: string
  title: string
  location: string
  areaZone: string
  category: PropertyCategory
  badge: string
  priceLabel: string
  priceValueLakhs: number
  image: string
  specs: {
    label: string
    icon: 'bed' | 'bath' | 'area' | 'compass' | 'layers' | 'building'
  }[]
  summary: string
  highlights: string[]
  status: string
}

export interface ServiceItem {
  id: string
  title: string
  shortDescription: string
  details: string
  icon: 'land' | 'home' | 'building' | 'trending' | 'megaphone'
  tag: string
}

export interface TestimonialItem {
  id: string
  quote: string
  name: string
  location: string
  role: string
  initials: string
  rating: number
}

export const COMPANY_INFO = {
  name: 'PropertyWithDuo',
  industry: 'Real Estate',
  businessType: 'Property Consultancy & Marketing',
  headquarters: 'Nagpur, Maharashtra, India',
  founders: 'Gaurav Dhak & Anant Wagarhande',
  foundersList: [
    { name: 'Gaurav Dhak', role: 'Co-Founder, PropertyWithDuo' },
    { name: 'Anant Wagarhande', role: 'Co-Founder, PropertyWithDuo' },
  ],
  marketFocus: 'Nagpur and surrounding areas',
  targetAudience: 'Homebuyers, investors, property owners and developers',
  address: 'RPTS Road, Laxmi Nagar, Nagpur, Maharashtra, India',
  addressNote: 'Previously shared GA REALTY address — confirm before publishing.',
  email: 'garealty.nagpur@gmail.com',
  emailNote: 'Previously shared business email — confirm it remains active.',
  socialHandle: 'PropertyWithDuo',
  socialPlatforms: ['Instagram', 'Facebook'],
}

export const NAGPUR_LOCATIONS = [
  'All Locations',
  'Laxmi Nagar',
  'Wardha Road',
  'Dharampeth',
  'Besa - Pipla',
  'Hingna Road',
  'Somalwada',
]

export const PROPERTY_TYPES: ('All Types' | PropertyCategory)[] = [
  'All Types',
  'Residential Plots',
  'Residential Properties',
  'Commercial Properties',
  'Real Estate Investment',
]

export const BUDGET_RANGES = [
  { label: 'Any price', min: 0, max: Infinity },
  { label: 'Under ₹50 Lakh', min: 0, max: 50 },
  { label: '₹50 Lakh – ₹1 Cr', min: 50, max: 100 },
  { label: '₹1 Cr – ₹2 Cr', min: 100, max: 200 },
  { label: 'Above ₹2 Cr', min: 200, max: Infinity },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-plots',
    title: 'Residential Plots',
    shortDescription:
      'Plotted developments, residential land and opportunities for future construction.',
    details:
      'Curated NMRDA/RL-friendly plotted layouts across fast-growing Nagpur corridors like Wardha Road, Besa, Hingna, and MIHAN surroundings.',
    icon: 'land',
    tag: 'Land & Plots',
  },
  {
    id: 'residential-properties',
    title: 'Residential Properties',
    shortDescription:
      'Flats, apartments, independent houses and premium residential properties.',
    details:
      'Handpicked family homes, modern 2/3/4 BHK apartments, duplexes, and luxury bungalows tailored to your budget and lifestyle.',
    icon: 'home',
    tag: 'Homes & Living',
  },
  {
    id: 'commercial-properties',
    title: 'Commercial Properties',
    shortDescription:
      'Commercial spaces, shops, offices and business investment properties.',
    details:
      'High-visibility retail showrooms, office suites, and business-ready spaces in prime commercial hubs across Nagpur.',
    icon: 'building',
    tag: 'Business Spaces',
  },
  {
    id: 'real-estate-investment',
    title: 'Real Estate Investment',
    shortDescription:
      'Property investment opportunities with a focus on location, value and future potential.',
    details:
      'Strategic guidance on appreciation zones, infrastructure-led corridors, and balanced residential or commercial asset selection.',
    icon: 'trending',
    tag: 'Growth Focus',
  },
  {
    id: 'developer-collaboration',
    title: 'Developer Collaboration & Marketing',
    shortDescription:
      'Property promotion, inventory marketing, buyer connections and sales support for developers.',
    details:
      'End-to-end marketing partnerships with builders and infrastructure companies to position projects, attract qualified buyers, and accelerate sales.',
    icon: 'megaphone',
    tag: 'For Developers',
  },
]

export const PROPERTIES: PropertyItem[] = [
  {
    id: 'p1',
    title: 'Modern Villa in Laxmi Nagar',
    location: 'Laxmi Nagar, Nagpur',
    areaZone: 'Laxmi Nagar',
    category: 'Residential Properties',
    badge: 'For Sale',
    priceLabel: '₹2.40 Cr',
    priceValueLakhs: 240,
    image: '/images/prop-villa.jpg',
    specs: [
      { label: '4 Beds', icon: 'bed' },
      { label: '4 Baths', icon: 'bath' },
      { label: '3,200 sq.ft', icon: 'area' },
    ],
    summary:
      'A spacious contemporary independent villa designed for serene family living near RPTS Road, featuring sunlit interiors, private garden terrace, and refined modern finishes.',
    highlights: [
      'Prime Laxmi Nagar residential pocket',
      'Private landscaped lawn & covered parking',
      'Close to reputed schools, cafes & markets',
      'Consultancy-verified developer project',
    ],
    status: 'Sample Listing',
  },
  {
    id: 'p2',
    title: 'Luxury Apartment in Dharampeth',
    location: 'Dharampeth, Nagpur',
    areaZone: 'Dharampeth',
    category: 'Residential Properties',
    badge: 'For Sale',
    priceLabel: '₹1.15 Cr',
    priceValueLakhs: 115,
    image: '/images/prop-apartment.jpg',
    specs: [
      { label: '3 Beds', icon: 'bed' },
      { label: '3 Baths', icon: 'bath' },
      { label: '1,850 sq.ft', icon: 'area' },
    ],
    summary:
      'Boutique low-rise 3 BHK residence in the heart of Dharampeth with wide glass balconies, cross-ventilation, designer lobby, and calm green surroundings.',
    highlights: [
      'Heart of West Nagpur connectivity',
      'Only two residences per floor for privacy',
      'Dedicated EV-ready covered car parking',
      'Ideal for families & long-term value',
    ],
    status: 'Sample Listing',
  },
  {
    id: 'p3',
    title: 'Family Home in Somalwada',
    location: 'Somalwada, Nagpur',
    areaZone: 'Somalwada',
    category: 'Residential Properties',
    badge: 'For Sale',
    priceLabel: '₹92 Lakh',
    priceValueLakhs: 92,
    image: '/images/prop-home.jpg',
    specs: [
      { label: '3 Beds', icon: 'bed' },
      { label: '3 Baths', icon: 'bath' },
      { label: '2,100 sq.ft', icon: 'area' },
    ],
    summary:
      'Elegant modern family home near Airport & Wardha Road corridor, offering generous living spaces, manicured front yard, and peaceful neighborhood charm.',
    highlights: [
      'Minutes from Nagpur Airport & Metro line',
      'Spacious living room & modular kitchen layout',
      'Quiet residential street with wide road',
      'Personalized site visit available',
    ],
    status: 'Sample Listing',
  },
  {
    id: 'p4',
    title: 'Gated Plotted Layout, Wardha Rd',
    location: 'Wardha Road, Nagpur',
    areaZone: 'Wardha Road',
    category: 'Residential Plots',
    badge: 'Plot',
    priceLabel: '₹38 Lakh',
    priceValueLakhs: 38,
    image: '/images/prop-plot.jpg',
    specs: [
      { label: 'East Facing', icon: 'compass' },
      { label: 'Gated Layout', icon: 'layers' },
      { label: '1,500 sq.ft', icon: 'area' },
    ],
    summary:
      'Well-planned residential plot in an appreciating Wardha Road gated layout with wide tree-lined concrete avenues, landscaped park, and street lighting.',
    highlights: [
      'Strong future appreciation corridor',
      'Wide internal roads & drainage infrastructure',
      'Suitable for future custom home construction',
      'Multiple plot sizes available on enquiry',
    ],
    status: 'Sample Listing',
  },
  {
    id: 'p5',
    title: 'Boutique Commercial Plaza',
    location: 'Laxmi Nagar, Nagpur',
    areaZone: 'Laxmi Nagar',
    category: 'Commercial Properties',
    badge: 'Commercial',
    priceLabel: '₹1.65 Cr',
    priceValueLakhs: 165,
    image: '/images/prop-commercial.jpg',
    specs: [
      { label: 'Ground + 3', icon: 'building' },
      { label: 'Main Road', icon: 'compass' },
      { label: '1,400 sq.ft', icon: 'area' },
    ],
    summary:
      'High-visibility boutique commercial office and retail space positioned along a bustling Nagpur avenue, ideal for business owners and rental-yield investors.',
    highlights: [
      'Excellent frontage & customer parking',
      'Modern glass facade & lift access',
      'High rental demand business catchment',
      'Developer-direct enquiry support',
    ],
    status: 'Sample Listing',
  },
  {
    id: 'p6',
    title: 'Investment Plot, Besa - Pipla',
    location: 'Besa - Pipla, Nagpur',
    areaZone: 'Besa - Pipla',
    category: 'Real Estate Investment',
    badge: 'Investment',
    priceLabel: '₹29 Lakh',
    priceValueLakhs: 29,
    image: '/images/prop-plot.jpg',
    specs: [
      { label: 'Corner Plot', icon: 'compass' },
      { label: 'High Growth', icon: 'layers' },
      { label: '1,250 sq.ft', icon: 'area' },
    ],
    summary:
      'Curated land investment opportunity in the rapidly developing Besa-Pipla belt, selected for connectivity, surroundings, and medium-to-long-term growth potential.',
    highlights: [
      'Emerging residential expansion zone in Nagpur',
      'Surrounded by upcoming housing projects',
      'Budget-friendly entry point for investors',
      'Guided documentation & consultation support',
    ],
    status: 'Sample Listing',
  },
]

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'PropertyWithDuo made our entire home search in Nagpur smooth and stress-free. Their honest guidance saved us weeks of guesswork.',
    name: 'Rohan Deshmukh',
    location: 'Laxmi Nagar, Nagpur',
    role: 'Homebuyer',
    initials: 'RD',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'Professional, responsive and well-connected with reliable developers. We found the right residential plot matching our exact budget.',
    name: 'Sneha Kulkarni',
    location: 'Wardha Road, Nagpur',
    role: 'Investor',
    initials: 'SK',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'An exceptional experience from shortlisting to site visits. Gaurav and Anant truly understand both family needs and future property value.',
    name: 'Amitabh Joshi',
    location: 'Dharampeth, Nagpur',
    role: 'Property Owner',
    initials: 'AJ',
    rating: 5,
  },
]
