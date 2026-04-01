import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Heritage = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal items on scroll
      gsap.from('.bento-item', {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1.5,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="heritage" className="bg-[var(--bg-black)] py-32 px-6 md:py-60 overflow-hidden selection:bg-white selection:text-black">
      <div className="container max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div>
            <span className="section-subtitle block text-[var(--fs-xs)] uppercase tracking-[0.8em] text-white/30 mb-4 font-heading">Our Legacy</span>
            <h2 className="section-title text-[var(--fs-lg)] md:text-[var(--fs-xl)] font-heading leading-none uppercase tracking-tighter text-white">Heritage<span className="text-white/20">.</span></h2>
          </div>
          <div className="flex gap-4 pb-4">
            <div className="w-12 h-[1px] bg-white/20"></div>
            <span className="text-white/40 text-[var(--fs-xs)] uppercase tracking-widest font-heading font-bold">Established 2024</span>
          </div>
        </div>

        {/* Bento Grid (Vibrant Images) */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-8 h-auto md:h-[1000px]">
          
          <div className="bento-item md:col-span-8 md:row-span-1 relative group overflow-hidden bg-white/5 border border-white/5 aspect-video md:h-full">
            <img 
              src="/assets/hero_sunset.png" 
              alt="Automotive Inspiration" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-black)]/90 via-transparent to-transparent p-12 flex flex-col justify-end pointer-events-none">
              <h3 className="text-[var(--fs-md)] font-heading uppercase text-white mb-4">Born from Velocity</h3>
              <p className="text-[var(--fs-base)] text-white/60 max-w-md">Our architectural language is a direct translation of hypercar dynamics. Every curve serves a purpose.</p>
            </div>
          </div>

          <div className="bento-item md:col-span-4 md:row-span-2 relative group overflow-hidden bg-white/5 border border-white/5 aspect-[4/5] md:h-full">
            <img 
              src="/assets/hero.png" 
              alt="Construction Detail" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-black)]/90 via-transparent to-transparent p-12 flex flex-col justify-end pointer-events-none">
              <h3 className="text-[var(--fs-md)] font-heading uppercase text-white mb-4">Structural Purity</h3>
              <p className="text-[var(--fs-base)] text-white/60">Materials selected not just for beauty, but for their structural integrity and presence.</p>
            </div>
          </div>

          <div className="bento-item md:col-span-4 md:row-span-1 relative group overflow-hidden bg-white/5 border border-white/5 aspect-square md:h-full flex flex-col justify-center p-12 backdrop-blur-xl">
             <h4 className="text-white/40 text-[var(--fs-xs)] uppercase tracking-[0.4em] mb-8 font-heading">Vision</h4>
             <p className="text-[var(--fs-base)] leading-relaxed italic text-white/80">"To build homes that don't just exist in a location, but define it."</p>
          </div>

          <div className="bento-item md:col-span-4 md:row-span-1 relative group overflow-hidden bg-white/5 border border-white/5 aspect-video md:h-full">
            <img 
              src="/assets/interior.png" 
              alt="Interior" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-black)]/90 via-transparent to-transparent p-12 flex flex-col justify-end pointer-events-none">
              <h3 className="text-[var(--fs-md)] font-heading uppercase text-white tracking-widest">The Design</h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Heritage;
