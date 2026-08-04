import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/legal-page';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How 3C Holdings collects, uses and protects personal information.',
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy Policy"
      title="How we handle your"
      accent="information."
      lede="We collect only what we need to assess and place a funding application, and we do not sell your information."
      sections={[
        {
          heading: 'What we collect',
          body: 'Contact details, business information and any financial documentation you choose to share with us in support of a funding application.',
        },
        {
          heading: 'How we use it',
          body: 'To assess your requirement, prepare submissions to funding partners on your behalf, and communicate with you about your application.',
        },
        {
          heading: 'Who we share it with',
          body: 'Only the funding partners relevant to your application, and only with your consent. We do not sell personal information to third parties.',
        },
        {
          heading: 'Your rights under POPIA',
          body: 'You may request access to, correction of, or deletion of the personal information we hold about you, subject to our record-keeping obligations.',
        },
      ]}
    />
  );
}
