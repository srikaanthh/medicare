import { OmiHero } from '@/components/sections/omi-hero';
import { OmiTrustBar } from '@/components/sections/omi-trust-bar';
import { OmiAbout } from '@/components/sections/omi-about';
import { OmiProblem } from '@/components/sections/omi-problem';
import { OmiHowItWorks } from '@/components/sections/omi-how-it-works';
import { OmiOfferings } from '@/components/sections/omi-offerings';
import { OmiMarkers } from '@/components/sections/omi-markers';
import { OmiTestimonials } from '@/components/sections/omi-testimonials';
import { OmiFAQ } from '@/components/sections/omi-faq';
import { OmiCTA } from '@/components/sections/omi-cta';

export default function Home() {
  return (
    <main className="w-full">
      <OmiHero />
      <OmiTrustBar />
      <OmiAbout />
      <OmiProblem />
      <OmiHowItWorks />
      <OmiOfferings />
      <OmiMarkers />
      <OmiTestimonials />
      <OmiFAQ />
      <OmiCTA />
    </main>
  );
}
