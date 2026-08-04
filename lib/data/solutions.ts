import { img, type ImageKey } from '@/lib/images';

export type Solution = {
  slug: string;
  title: string;
  short: string;
  body: string;
  image: ImageKey;
};

/** The twelve headline funding solutions carried on the homepage rail. */
export const solutions: Solution[] = [
  {
    slug: 'acquisition-capital',
    title: 'Acquisition Capital',
    short: 'Finance acquisitions, mergers, buyouts and franchise purchases.',
    body: 'Capital structured around the target — whether you are buying out a partner, absorbing a competitor or acquiring an established franchise. We model the deal, secure the funding and manage credit through to transfer.',
    image: 'meeting',
  },
  {
    slug: 'startup-capital',
    title: 'Startup Capital',
    short: 'Funding to launch your business and bring the vision to life.',
    body: 'Early-stage facilities for founders with a viable plan and a route to revenue. We help you present the business properly and match it to lenders who fund at this stage.',
    image: 'boardroom',
  },
  {
    slug: 'expansion-capital',
    title: 'Expansion Capital',
    short: 'Grow the business with funding for assets, stock and new sites.',
    body: 'Growth capital for a second branch, a bigger plant, deeper stock cover or a new market. Structured so repayment tracks the revenue the expansion creates.',
    image: 'desk',
  },
  {
    slug: 'working-capital',
    title: 'Working Capital & Term Finance',
    short: 'Keep operations running with flexible working capital.',
    body: 'Revolving facilities and medium-term loans that smooth the gap between paying suppliers and getting paid. Sized to your actual cash-conversion cycle, not a generic formula.',
    image: 'charts',
  },
  {
    slug: 'asset-based-finance',
    title: 'Asset Based Finance',
    short: 'Unlock capital from your assets, without selling them.',
    body: 'Finance secured against plant, equipment, vehicles, yellow machines or property. You keep the asset working in the business while the value on your balance sheet becomes usable capital.',
    image: 'logistics',
  },
  {
    slug: 'invoice-discounting',
    title: 'Invoice Discounting',
    short: 'Turn your unpaid invoices into working capital.',
    body: 'Release cash tied up in your debtors book against confirmed invoices, with payouts in as little as 24 hours. Confidential or disclosed, single-invoice or whole-book.',
    image: 'invoice',
  },
  {
    slug: 'trade-finance',
    title: 'Trade Finance',
    short: 'Import, export, letters of credit and guarantees.',
    body: 'Facilities that let you take on the larger order — import funding, export cover, letters of credit and bank guarantees, domestically and through our international desk.',
    image: 'harbour',
  },
  {
    slug: 'bridging-finance',
    title: 'Bridging Finance',
    short: 'Short-term funding to bridge today and tomorrow.',
    body: 'Access the proceeds from a property sale, a signed contract or a pending payout sooner. Fast, short-dated and repaid from the underlying transaction.',
    image: 'towerDusk',
  },
  {
    slug: 'unsecured-business-loans',
    title: 'Unsecured Business Loans',
    short: 'Quick access to cash without pledging security.',
    body: 'Where the trading history is strong, we arrange facilities that do not require an asset to be bonded — decided on cash flow and track record rather than collateral.',
    image: 'laptop',
  },
  {
    slug: 'development-property-finance',
    title: 'Development & Property Finance',
    short: 'Funding for property development and construction.',
    body: 'Land acquisition, construction draws, residential and commercial development, industrial property and agricultural property — structured in tranches against build progress.',
    image: 'structure',
  },
  {
    slug: 'commercial-finance',
    title: 'Commercial Finance',
    short: 'Financial solutions for your commercial customers.',
    body: 'Commercial property, commercial vehicles, office equipment and security systems — asset and term finance for the operational backbone of the business.',
    image: 'facade',
  },
  {
    slug: 'purchase-order-finance',
    title: 'Purchase Order Finance',
    short: 'Your signed PO is your collateral, we fund the rest.',
    body: 'Funding against confirmed purchase orders and contracts so you can pay suppliers and deliver on orders larger than your balance sheet would normally allow.',
    image: 'meetingWide',
  },
];

/** The four options given hero treatment on the flyer. */
export const highlightedOptions = [
  {
    title: 'Asset Backed',
    body: 'Unlock capital from your assets, without selling them.',
    href: '/solutions#asset-based-finance',
  },
  {
    title: 'Purchase Order',
    body: 'Your signed PO is your collateral, we fund the rest.',
    href: '/solutions#purchase-order-finance',
  },
  {
    title: 'Property Bridging',
    body: 'Access the proceeds from your property sale, sooner.',
    href: '/solutions#bridging-finance',
  },
  {
    title: 'Invoice Discounting',
    body: 'Turn your unpaid invoices into working capital.',
    href: '/solutions#invoice-discounting',
  },
] as const;

export type SolutionGroup = {
  slug: string;
  title: string;
  lede: string;
  image: ImageKey;
  items: { name: string; note?: string }[];
};

/** The full service library, grouped as the flyer taxonomy presents it. */
export const solutionGroups: SolutionGroup[] = [
  {
    slug: 'property-development',
    title: 'Property & Development',
    lede: 'From a first home to a multi-phase development, finance structured against the asset and the build programme.',
    image: 'home',
    items: [
      { name: 'Residential Property Financing' },
      { name: 'Residential Home Loan' },
      { name: 'Building a Residential Home' },
      { name: 'Buying Vacant Land' },
      { name: 'Installment Sales Agreement' },
      { name: 'Commercial Financing' },
      { name: 'Industrial Property Financing' },
      { name: 'Development Financing' },
      { name: 'Agricultural Property Financing' },
      { name: 'Property Bridging Finance' },
    ],
  },
  {
    slug: 'business-trade',
    title: 'Business & Trade',
    lede: 'Working capital, growth funding and trade facilities for operating businesses at every stage.',
    image: 'meeting',
    items: [
      { name: 'Business Financing' },
      { name: 'Unsecured & Secured Business Financing' },
      { name: 'Bridging Finance & Trade Financing' },
      { name: 'Medium-Term Loans' },
      { name: 'Factoring' },
      { name: 'Invoice Discounting' },
      { name: 'Purchase Order Finance' },
      { name: 'Debt Consolidation' },
      { name: 'Business Consultation & Business Rescue' },
      { name: 'Agricultural Financing' },
    ],
  },
  {
    slug: 'asset-vehicle',
    title: 'Asset & Vehicle',
    lede: 'Finance the equipment that earns — without tying up the cash the business needs to trade.',
    image: 'logistics',
    items: [
      { name: 'Asset & Vehicle Financing' },
      { name: 'Office Equipment' },
      { name: 'Security and Solar Systems' },
      { name: 'Motor Vehicles & Leisure' },
      { name: 'Commercial Vehicles' },
      { name: 'Yellow Machines' },
      { name: 'Agricultural Equipment Financing' },
    ],
  },
  {
    slug: 'solar',
    title: 'Solar Solutions',
    lede: 'Energy independence financed as an asset, with repayment set against the saving it produces.',
    image: 'solarRoof',
    items: [
      { name: 'Residential Solar' },
      { name: 'Industrial Solar' },
      { name: 'Commercial Solar' },
      { name: 'Agricultural Solar' },
    ],
  },
];

export const solutionImage = (key: ImageKey) => img[key];
