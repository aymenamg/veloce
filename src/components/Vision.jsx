import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Vision = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.vision-reveal', {
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="vision" className="bg-black py-32 px-6 md:py-60 selection:bg-white selection:text-black border-t border-white/10">
      <div className="container max-w-7xl mx-auto flex flex-col md:flex-row gap-24 items-center">
        
        {/* Left: Text Content (Absolute Monochrome) */}
        <div className="md:w-1/2">
          <span className="vision-reveal block text-[var(--fs-xs)] uppercase tracking-[1em] text-white mb-6 font-heading font-bold">The Vision</span>
          <h2 className="vision-reveal text-[var(--fs-lg)] font-heading leading-tight uppercase tracking-tighter text-white mb-12">
            The era <br /> of <br /> <span className="italic font-light">Presence.</span>
          </h2>
          <p className="vision-reveal text-[var(--fs-base)] md:text-[var(--fs-md)] font-body text-white leading-relaxed mb-12 font-bold uppercase tracking-widest">
            A property that doesn't just dominate its space, but commands it. Architectural authority through monochromatic purity.
          </p>
          <div className="vision-reveal w-24 h-[2px] bg-white"></div>
        </div>

        {/* Right: Immersive Detail (Full Color) */}
        <div className="md:w-1/2 relative group overflow-hidden border border-white/20 min-h-[400px] md:min-h-[600px]">
          <img 
            src="/assets/interior.png" 
            alt="Monolithic Architectural Detail" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-12 flex flex-col justify-end pointer-events-none">
            <h4 className="text-white text-[10px] uppercase tracking-[0.4em] font-heading font-bold">Absolute Presence</h4>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
