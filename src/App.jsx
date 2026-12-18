import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Header from './components/Header';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import QuickMoveSelector from './sections/QuickMoveSelector';
import Services from './sections/Services';
import HomeSizeSolutions from './sections/HomeSizeSolutions';
import PlanYourMove from './sections/PlanYourMove';
import MovingProcess from './sections/MovingProcess';
import PackingMaterials from './sections/PackingMaterials';
import FragileBelongings from './sections/FragileBelongings';
import OfficeRelocation from './sections/OfficeRelocation';
import RelocationComparison from './sections/RelocationComparison';
import VehicleTransportation from './sections/VehicleTransportation';
import Storage from './sections/Storage';
import PreparationChecklist from './sections/PreparationChecklist';
import CostConsiderations from './sections/CostConsiderations';
import ServiceAreas from './sections/ServiceAreas';
import About from './sections/About';
import Team from './sections/Team';
import WhyChooseUs from './sections/WhyChooseUs';
import BrandStats from './sections/BrandStats';
import MovingScenarios from './sections/MovingScenarios';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Contact from './sections/Contact';

export default function App() {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 750,
      offset: 80,
      easing: 'ease-out-cubic',
      once: true,
      disable: prefersReducedMotion,
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-warm-white text-deep-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-evergreen focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-warm-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <QuickMoveSelector />
        <Services />
        <HomeSizeSolutions />
        <PlanYourMove />
        <MovingProcess />
        <PackingMaterials />
        <FragileBelongings />
        <OfficeRelocation />
        <RelocationComparison />
        <VehicleTransportation />
        <Storage />
        <PreparationChecklist />
        <CostConsiderations />
        <ServiceAreas />
        <About />
        <Team />
        <WhyChooseUs />
        <BrandStats />
        <MovingScenarios />
        <Gallery />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
