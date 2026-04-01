import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Introduction = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reveal-item', {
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
    <section ref={sectionRef} id="about" className="bg-black py-32 px-6 md:py-60 selection:bg-white selection:text-black">
      <div className="container max-w-5xl mx-auto flex flex-col items-center text-center">
        <span className="reveal-item block text-[var(--fs-xs)] uppercase tracking-[1em] text-white/80 mb-12 font-heading font-bold">The Concept</span>
        
        <h2 className="reveal-item text-[var(--fs-md)] md:text-[var(--fs-lg)] font-heading leading-tight uppercase tracking-tighter text-white mb-16">
          A residential experiment <br /> in <span className="italic font-light">pure velocity.</span>
        </h2>

        <div className="reveal-item max-w-3xl border-l-2 border-white pl-12 text-left">
          <p className="text-[var(--fs-base)] md:text-[var(--fs-md)] font-body text-white/90 leading-snug font-bold">
            VELOCE is not a building. It's a high-performance living environment where architectural form is dictated by the principles of aerodynamics and mechanical presence. 
          </p>
          <div className="mt-12 w-24 h-[1px] bg-white"></div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
