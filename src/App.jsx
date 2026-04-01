import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import ModernMenu from './components/ModernMenu';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import ResidenceCards from './components/ResidenceCards';
import Heritage from './components/Heritage';
import Press from './components/Press';
import Vision from './components/Vision';
import FloatingConcierge from './components/FloatingConcierge';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const scrollRef = useRef(null);

  useEffect(() => {
    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="main-wrapper bg-black selection:bg-white selection:text-black">
      {/* 2. Custom Interactive Cursor */}
      <CustomCursor />
      
      {/* 3. Global Noise Texture for 'Premium' feel */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-overlay noise-overlay"></div>
      
      {/* 4. Floating Concierge (WhatsApp) */}
      <FloatingConcierge />

      {/* 5. The 10k Modernist Menu */}
      <ModernMenu />
      
      <main ref={scrollRef}>
        <Hero />
        <Press />
        <Introduction />
        <Heritage />
        <Vision />
        <ResidenceCards />
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}

export default App;
