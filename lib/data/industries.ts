import type { ImageKey } from '@/lib/images';

export type Industry = {
  slug: string;
  title: string;
  body: string;
  facilities: string[];
  image: ImageKey;
};

export const industries: Industry[] = [
  {
    slug: 'property-construction',
    title: 'Property & Construction',
    body: 'Developers, contractors and landlords funding land, build programmes and completed stock.',
    facilities: ['Development Finance', 'Property Bridging', 'Commercial Property'],
    image: 'structure',
  },
  {
    slug: 'agriculture',
    title: 'Agriculture & Agri-Processing',
    body: 'Producers and processors financing land, equipment, inputs and seasonal working capital.',
    facilities: ['Agricultural Property', 'Equipment Finance', 'Seasonal Working Capital'],
    image: 'farmland',
  },
  {
    slug: 'manufacturing',
    title: 'Manufacturing & Industrial',
    body: 'Plant expansion, machinery acquisition and stock funding for producers scaling output.',
    facilities: ['Asset Based Finance', 'Expansion Capital', 'Industrial Property'],
    image: 'facade',
  },
  {
    slug: 'logistics',
    title: 'Logistics & Transport',
    body: 'Fleet acquisition, yellow machines and route expansion for operators moving goods.',
    facilities: ['Commercial Vehicles', 'Yellow Machines', 'Working Capital'],
    image: 'logistics',
  },
  {
    slug: 'wholesale-retail',
    title: 'Wholesale & Retail',
    body: 'Stock cover, store rollouts and supplier terms for businesses trading on volume.',
    facilities: ['Purchase Order Finance', 'Invoice Discounting', 'Trade Finance'],
    image: 'meetingWide',
  },
  {
    slug: 'energy',
    title: 'Energy & Solar',
    body: 'Residential, commercial, industrial and agricultural energy independence projects.',
    facilities: ['Solar Solution Financing', 'Asset Finance', 'Development Finance'],
    image: 'solarFarm',
  },
  {
    slug: 'professional-services',
    title: 'Professional Services',
    body: 'Practices and consultancies funding acquisitions, partner buy-ins and premises.',
    facilities: ['Acquisition Capital', 'Unsecured Business Loans', 'Office Equipment'],
    image: 'officeFloor',
  },
  {
    slug: 'import-export',
    title: 'Import & Export',
    body: 'Cross-border traders using documentary credit and offshore structures to transact.',
    facilities: ['Letters of Credit', 'SBLC', 'SPV Formation'],
    image: 'harbour',
  },
];
