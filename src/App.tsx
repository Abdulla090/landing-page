import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustedBy } from './components/TrustedBy';
import { BentoFeatures } from './components/BentoFeatures';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090b] overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustedBy />
      <BentoFeatures />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}
