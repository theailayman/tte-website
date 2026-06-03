/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navigation from './components/Navigation';
import Hero from './components/Hero';
import PainSection from './components/PainSection';
import PromiseSection from './components/PromiseSection';
import DemoWalkthrough from './components/DemoWalkthrough';
import Testimonials from './components/Testimonials';
import WhatsIncluded from './components/WhatsIncluded';
import CommandCenterFeatures from './components/CommandCenterFeatures';
import FounderStory from './components/FounderStory';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-charcoal flex flex-col selection:bg-terracotta selection:text-white antialiased">
      <Navigation />
      <main className="flex-grow">
        <Hero />
        <PainSection />
        <PromiseSection />
        <DemoWalkthrough />
        <Testimonials />
        <WhatsIncluded />
        <CommandCenterFeatures />
        <FounderStory />
        <PricingSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
