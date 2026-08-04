import dynamic from 'next/dynamic';
import { Hero } from '@/components/hero/hero';
import { StatBar } from '@/components/stat-bar/stat-bar';
import { FundingRail } from '@/components/funding-rail/funding-rail';

// Everything below the fold is split out so the hero ships on its own.
const FundingOptions = dynamic(() =>
  import('@/components/funding-range/funding-options').then((m) => m.FundingOptions),
);
const StrategicCapital = dynamic(() =>
  import('@/components/strategic-capital/strategic-capital').then(
    (m) => m.StrategicCapital,
  ),
);
const ProcessTimeline = dynamic(() =>
  import('@/components/process-timeline/process-timeline').then((m) => m.ProcessTimeline),
);
const GlobalReach = dynamic(() =>
  import('@/components/global-reach/global-reach').then((m) => m.GlobalReach),
);
const CtaBanner = dynamic(() =>
  import('@/components/cta-banner/cta-banner').then((m) => m.CtaBanner),
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatBar />
      <FundingRail />
      <FundingOptions />
      <StrategicCapital />
      <ProcessTimeline />
      <GlobalReach />
      <CtaBanner />
    </>
  );
}
