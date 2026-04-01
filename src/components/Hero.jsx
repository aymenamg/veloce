import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Button } from "@/components/ui/button";

const Hero = () => {
  const heroRef = useRef(null);
  const mainBtnRef = useRef(null);
  const secBtnRef = useRef(null);
  const leftContentRef = useRef(null);
  const rightImageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 });
      
      tl.from(rightImageRef.current, {
        x: 100,
        opacity: 0,
        duration: 2.5,
        ease: 'power3.out'
      })
      .from('.tagline-reveal', {
        x: -40,
        opacity: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: 'expo.out'
      }, "-=1.5")
      .from('.thumb-zone-split', {
        y: 30,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
      }, "-=0.8")
      .from('.spec-plate-split', {
        y: 20,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
      }, "-=0.8");

      // MAGNETIC 10k BUTTON MOTION
      [mainBtnRef, secBtnRef].forEach((ref) => {
        if (!ref.current) return;
        const btn = ref.current;
        const handleMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - (rect.left + rect.width / 2);
          const y = e.clientY - (rect.top + rect.height / 2);
          gsap.to(btn, { x: x * 0.25, y: y * 0.6, duration: 0.4, ease: 'power2.out' });
        };
        const handleLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'power2.out' });
        btn.addEventListener('mousemove', handleMove);
        btn.addEventListener('mouseleave', handleLeave);
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen w-full flex flex-col md:flex-row overflow-hidden bg-[var(--bg-black)] selection:bg-white selection:text-black">
      
      {/* 1. Left Content Area (Absolute 10k Monochrome) */}
      <div ref={leftContentRef} className="relative z-20 w-full md:w-[45%] h-full flex flex-col justify-center px-8 md:px-20 pt-32 pb-24 bg-[var(--bg-black)]">
        
        <div className="max-w-xl">
          <span className="tagline-reveal block text-[var(--fs-xs)] uppercase tracking-[0.8em] text-white/40 mb-8 font-heading">
            A Legacy Defined by Motion
          </span>
          <h1 className="tagline-reveal text-[var(--fs-lg)] md:text-[var(--fs-xl)] font-heading leading-[1.1] uppercase tracking-tighter text-white mb-12">
            Architecture <br /> In <span className="italic font-light">Motion.</span>
          </h1>

          {/* 10k PHYSICAL BUTTON SYSTEM */}
          <div className="thumb-zone-split flex flex-col sm:flex-row gap-6 mb-20">
            <div ref={mainBtnRef} className="w-full sm:w-auto">
              <Button 
                className="bg-white text-black hover:bg-black hover:text-white border border-white h-20 w-full sm:w-64 text-[10px] tracking-[0.5em] font-heading uppercase rounded-none transition-all duration-500 shadow-2xl font-bold"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                Inquire Now
              </Button>
            </div>
            
            <div ref={secBtnRef} className="w-full sm:w-auto">
              <Button 
                variant="outline"
                className="bg-transparent border-white/40 text-white hover:bg-white hover:text-black h-20 w-full sm:w-64 text-[10px] tracking-[0.5em] font-heading uppercase rounded-none transition-all duration-500 font-bold"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                Exclusive Briefing
              </Button>
            </div>
          </div>

          {/* 10k SPEC PLATE (Pure White Contrast) */}
          <div className="spec-plate-split flex items-center gap-8 border-t border-white/20 pt-12">
             <div className="flex flex-col gap-1">
                <span className="text-[var(--fs-xs)] font-mono tracking-[0.4em] text-white/40 uppercase">Edition</span>
                <span className="text-[var(--fs-sm)] font-mono tracking-widest text-white">VLCE-001/120</span>
             </div>
             <div className="h-10 w-[1px] bg-white/20"></div>
             <div className="flex flex-col gap-1">
                <span className="text-[var(--fs-xs)] font-mono tracking-[0.4em] text-white/60 uppercase font-bold">Allocation</span>
                <span className="text-[var(--fs-sm)] font-mono tracking-widest text-white uppercase font-bold">92.4% RESERVED</span>
             </div>
          </div>
        </div>

        {/* Decorative Hairline */}
        <div className="absolute right-0 top-1/4 w-[1px] h-1/2 bg-white/10 hidden md:block"></div>
      </div>

      <div className="relative w-full md:w-[55%] h-[50vh] md:h-full overflow-hidden">
        <div ref={rightImageRef} className="w-full h-full relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-black)] via-transparent to-transparent z-10 md:hidden"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-black)] to-transparent z-10 hidden md:block w-32"></div>
          
          <img 
            src="/assets/hero_sapphire_split.png" 
            alt="Veloce Architectural Masterpiece" 
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>

    </section>
  );
};

export default Hero;
