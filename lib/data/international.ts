export type Instrument = {
  code: string;
  title: string;
  body: string;
};

export const bankInstruments: Instrument[] = [
  {
    code: 'LC',
    title: 'Letter of Credit',
    body: 'Documentary credit that guarantees payment to your supplier on presentation of compliant documents — the working currency of cross-border trade.',
  },
  {
    code: 'BG',
    title: 'Bank Guarantees',
    body: 'Bank-issued undertakings for performance, advance payment, retention and tender obligations, so counterparties transact with confidence.',
  },
  {
    code: 'SBLC',
    title: 'Standby Letter of Credit',
    body: 'A standing guarantee of last resort that lets you secure supply lines, leases and contracts without releasing cash as collateral.',
  },
  {
    code: 'PA',
    title: 'Preadvise Messages',
    body: 'SWIFT preadvice confirming an instrument is being issued — evidence of capacity while the full instrument is prepared.',
  },
];

export const internationalServices = [
  {
    title: 'SPV & Entity Formation',
    body: 'Incorporation of special purpose vehicles and legal entities in over 90 jurisdictions, structured for the transaction they are built to hold.',
  },
  {
    title: 'Bank Account Facilitation',
    body: 'Opening and facilitation of corporate and SPV bank accounts internationally, with introductions to correspondent banking partners.',
  },
  {
    title: 'Credit Ratings',
    body: 'Coordination of credit rating exercises to support instrument issuance, counterparty due diligence and lender onboarding.',
  },
  {
    title: 'Trade Finance Certification',
    body: 'Certification and documentary support for trade finance programmes, including compliance and verification requirements.',
  },
  {
    title: 'Payment Services',
    body: 'Cross-border payment rails and settlement support for entities trading across multiple currencies and jurisdictions.',
  },
  {
    title: 'IT Solutions',
    body: 'Technology and systems support for internationally structured groups — reporting, treasury visibility and secure document flow.',
  },
  {
    title: 'Monetisation of LCs',
    body: 'Monetisation of letters of credit and bank instruments, converting documentary credit into deployable working capital.',
  },
  {
    title: 'Digital Asset Facilitation',
    body: 'Buy, sell or borrow against most major cryptocurrencies through vetted counterparties and regulated venues.',
  },
];

/**
 * Pin coordinates are expressed as percentages of the stylised map viewport,
 * not true lat/long — the map is an illustration, not a projection.
 */
export type GlobalPin = {
  city: string;
  country: string;
  x: number;
  y: number;
  /** A 3C desk rather than a jurisdiction we transact into. */
  home: boolean;
};

export const globalPins: GlobalPin[] = [
  { city: 'London', country: 'United Kingdom', x: 46.5, y: 26, home: false },
  { city: 'Toronto', country: 'Canada', x: 23, y: 30, home: false },
  { city: 'New York', country: 'United States', x: 26, y: 34, home: false },
  { city: 'Dubai', country: 'United Arab Emirates', x: 60, y: 43, home: false },
  { city: 'Singapore', country: 'Singapore', x: 74, y: 56, home: false },
  { city: 'Mauritius', country: 'Mauritius', x: 60.5, y: 71, home: true },
  { city: 'Durban', country: 'South Africa', x: 53, y: 74, home: true },
];
