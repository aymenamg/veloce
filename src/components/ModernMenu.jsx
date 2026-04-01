import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

const ModernMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const overlayRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    if (isOpen) {
      gsap.to(overlayRef.current, {
        clipPath: 'circle(150% at 50% 50%)',
        duration: 1.2,
        ease: 'expo.inOut'
      });
      gsap.fromTo(linksRef.current, 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'expo.out', delay: 0.5 }
      );
    } else {
      gsap.to(overlayRef.current, {
        clipPath: 'circle(0% at 50% 50%)',
        duration: 1,
        ease: 'expo.inOut'
      });
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: 'Heritage', href: '#heritage' },
    { name: 'Residences', href: '#residences' },
    { name: 'Lifestyle', href: '#lifestyle' },
    { name: 'Inquire', href: '#contact' }
  ];

  return (
    <>
      {/* 1. The Restored Glass-Pill (Modernist Standard) */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-sm px-8 py-5 bg-black/60 border border-white/20 backdrop-blur-2xl rounded-full flex items-center justify-between transition-all duration-500 hover:w-[95%] hover:max-w-md group selection:bg-white selection:text-black shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-2">
          <span className="text-white font-heading tracking-tighter text-[10px] sm:text-[12px] uppercase font-bold">VELOCE<span className="text-white/20">.</span></span>
        </div>
        
        <button 
          onClick={toggleMenu}
          className="flex flex-col gap-1.5 focus:outline-none group/btn px-2"
          aria-label="Toggle Menu"
        >
          <div className={`w-8 h-[1px] bg-white transition-all duration-500 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
          <div className={`w-8 h-[1px] bg-white transition-all duration-500 ${isOpen ? 'opacity-0' : ''}`}></div>
          <div className={`w-8 h-[1px] bg-white transition-all duration-500 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
        </button>
      </nav>

      {/* 2. Cinematic Binary Overlay */}
      <div 
        ref={overlayRef}
        className="fixed inset-0 z-[90] bg-[var(--bg-black)] flex items-center justify-center pointer-events-none"
        style={{ clipPath: 'circle(0% at 50% 50%)' }}
      >
        <div className={`container max-w-4xl mx-auto flex flex-col items-center text-center px-6 ${isOpen ? 'pointer-events-auto' : ''}`}>
          <div className="space-y-8">
            {menuItems.map((item, i) => (
              <div key={i} className="overflow-hidden">
                <a 
                  ref={el => linksRef.current[i] = el}
                  href={item.href}
                  onClick={toggleMenu}
                  className="block text-[15vw] md:text-[6vw] font-heading uppercase text-white hover:italic transition-all duration-500 tracking-tighter leading-none"
                >
                  {item.name}<span className="text-white/10">.</span>
                </a>
              </div>
            ))}
          </div>

          <div className="mt-24 pt-12 border-t border-white/10 flex gap-12">
            {['Instagram', 'LinkedIn', 'Journal'].map((social, i) => (
              <a key={i} href="#" className="text-[10px] uppercase tracking-[0.6em] text-white/40 hover:text-white transition-colors font-bold">
                {social}
              </a>
            ))}
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-[0.01] pointer-events-none select-none z-0 overflow-hidden">
             <span className="text-[50vw] font-heading uppercase leading-none transform -rotate-12">MOTION</span>
        </div>
      </div>
    </>
  );
};

export default ModernMenu;
