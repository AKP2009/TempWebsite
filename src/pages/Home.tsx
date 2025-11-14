import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { Work } from '../components/Work';
import { Pricing } from '../components/Pricing';
import { CTA } from '../components/CTA';

export function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Work />
      <Pricing />
      <CTA />
    </>
  );
}