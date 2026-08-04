export const site = {
  name: '3C Holdings',
  tagline: 'Creative · Capital · Consultancy',
  description:
    'Alternative finance and capital consultancy. Tailored funding solutions from R250,000 to R50,000,000, plus international SPV, banking and trade-instrument facilitation across 90+ countries.',
  url: 'https://www.3choldings.co.za',
  phone: '+27 81 350 6012',
  phoneHref: 'tel:+27813506012',
  email: 'jonathan@3choldings.co.za',
  emailHref: 'mailto:jonathan@3choldings.co.za',
} as const;

export const nav = [
  { label: 'Solutions', href: '/solutions' },
  { label: 'International', href: '/international' },
  { label: 'Industries', href: '/industries' },
  { label: 'About', href: '/about' },
  { label: 'Profile', href: '/profile' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
] as const;

export const offices = [
  {
    city: 'Durban',
    region: 'KwaZulu-Natal',
    role: 'Head office',
    note: 'Origination, structuring and client advisory.',
  },
  {
    city: 'Johannesburg',
    region: 'Gauteng',
    role: 'Commercial',
    note: 'Corporate, trade and development finance desk.',
  },
  {
    city: 'Cape Town',
    region: 'Western Cape',
    role: 'Regional',
    note: 'Property, bridging and asset finance.',
  },
  {
    city: 'Mauritius',
    region: 'Indian Ocean',
    role: 'Offshore',
    note: 'SPV formation, offshore banking and trade instruments.',
    international: true,
  },
] as const;

export const stats = [
  { value: 500, prefix: 'R', suffix: 'M+', label: 'Capital facilitated' },
  { value: 100, prefix: '', suffix: '+', label: 'Funding partners' },
  { value: 24, prefix: '', suffix: ' hrs', label: 'Fast approvals' },
  { value: 90, prefix: '', suffix: '+', label: 'Countries covered' },
] as const;

export const fundingRange = {
  min: 250_000,
  max: 50_000_000,
  minLabel: 'R250,000',
  maxLabel: 'R50,000,000',
} as const;

export const processSteps = [
  {
    number: '01',
    title: 'Consultation',
    body: 'We sit down with you to understand the business, the opportunity and the capital it needs.',
  },
  {
    number: '02',
    title: 'Assessment',
    body: 'We assess affordability, security and timing, then shortlist the funding routes that actually fit.',
  },
  {
    number: '03',
    title: 'Structuring',
    body: 'We structure the facility — term, security, covenants — and prepare a lender-ready submission.',
  },
  {
    number: '04',
    title: 'Approval',
    body: 'We take the deal to our funding partners and manage credit, conditions and negotiation to approval.',
  },
  {
    number: '05',
    title: 'Funding',
    body: 'Facilities are drawn down and we stay on as your capital partner for the next stage of growth.',
  },
] as const;

export const pillars = [
  {
    title: 'Expertise',
    body: 'Deep financial expertise across multiple industries, from agriculture and property to trade and manufacturing.',
  },
  {
    title: 'Partnership',
    body: 'Strong relationships with South Africa’s best-in-class lenders, investors and alternative capital providers.',
  },
  {
    title: 'Commitment',
    body: 'Dedicated to your growth and long-term success — we structure for the deal after this one, too.',
  },
] as const;
