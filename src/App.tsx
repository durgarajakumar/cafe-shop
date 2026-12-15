import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Preloader } from './components/ui/Preloader';
import { MagneticCursor } from './components/ui/MagneticCursor';
import { AmbientAudioEngine } from './components/ui/AmbientAudio';
import { Navbar } from './components/ui/Navbar';
import { TastingBagDrawer } from './components/ui/TastingBagDrawer';
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp';

import { Section1Arrival } from './components/sections/Section1Arrival';
import { Section2Sanctuary } from './components/sections/Section2Sanctuary';
import { Section3Atelier } from './components/sections/Section3Atelier';
import { Section4Seating } from './components/sections/Section4Seating';
import { Section5Suites } from './components/sections/Section5Suites';
import { Section6Menu } from './components/sections/Section6Menu';
import { Section7Philosophy } from './components/sections/Section7Philosophy';
import { Section8Concierge } from './components/sections/Section8Concierge';
import { Section9SanctuaryLocation } from './components/sections/Section9SanctuaryLocation';
import { Section10NocturneFinale } from './components/sections/Section10NocturneFinale';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const navigateTo = useCallback((selector: string) => {
    const target = document.querySelector(selector);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, {
        duration: 1.45,
        offset: 0,
      });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#120E0C] text-[#F6F1E9]">
      {/* Subtle architectural stone grain overlay */}
      <div className="grain-overlay fixed inset-0 z-[5] opacity-35" />

      <Preloader />
      <MagneticCursor />
      <AmbientAudioEngine />
      <Navbar onNavigate={navigateTo} />
      <TastingBagDrawer />
      <FloatingWhatsApp />

      <main className="relative z-10">
        <Section1Arrival onEnterComplete={() => navigateTo('#sanctuary')} />
        <Section2Sanctuary />
        <Section3Atelier />
        <Section4Seating onPreferSeating={() => navigateTo('#concierge')} />
        <Section5Suites onReserveSuite={() => navigateTo('#concierge')} />
        <Section6Menu />
        <Section7Philosophy />
        <Section8Concierge />
        <Section9SanctuaryLocation />
      </main>

      <Section10NocturneFinale onNavigate={navigateTo} />
    </div>
  );
}

export default App;
