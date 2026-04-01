import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Press = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.press-track', {
        xPercent: -50,
        ease: 'none',
        duration: 30,
        repeat: -1,
      });
    }, scrollRef);
    return () => ctx.revert();
  }, []);

  const logos = [
    "REUTERS", "BLOOMBERG", "FORBES", "WALL STREET JOURNAL", "THE NATIONAL", "GULF BUSINESS"
  ];

  return (
    <div ref={scrollRef} className="bg-black py-16 border-y border-white/20 overflow-hidden selection:bg-white selection:text-black">
      <div className="press-track flex whitespace-nowrap items-center gap-24">
        {[...logos, ...logos].map((logo, i) => (
          <span 
            key={i} 
            className="text-white text-[12px] md:text-[var(--fs-xs)] font-heading font-bold uppercase tracking-[0.8em] transition-opacity duration-500 hover:opacity-100 opacity-60"
          >
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Press;
