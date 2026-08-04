import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/legal-page';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms governing use of the 3C Holdings website and services.',
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms & Conditions"
      title="The terms of"
      accent="engagement."
      lede="These terms govern your use of this website and our capital consultancy services."
      sections={[
        {
          heading: 'Nature of our service',
          body: '3C Holdings is a capital consultancy and facilitator. We introduce, structure and present funding applications to third-party lenders. We are not the lender and do not guarantee approval.',
        },
        {
          heading: 'Indicative figures',
          body: 'Amounts, ranges and timeframes shown on this site — including the funding range indicator — are indicative only. Final terms are set by the funding partner following credit assessment.',
        },
        {
          heading: 'Use of this website',
          body: 'Content on this site is provided for general information and does not constitute financial advice. You should obtain independent advice before entering into any credit agreement.',
        },
        {
          heading: 'Intellectual property',
          body: 'The 3C Holdings name, logo and site content are the property of 3C Holdings and may not be reproduced without written permission.',
        },
      ]}
    />
  );
}
