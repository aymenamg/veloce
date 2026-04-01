import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6 py-8">
      <div className={`container max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 ${isScrolled ? 'bg-black/60 backdrop-blur-xl py-4 px-10 rounded-none border border-white/10' : 'py-0'}`}>
        
        {/* Logo */}
        <div className="flex items-center gap-2">
            <span className="text-[var(--fs-md)] font-heading tracking-tighter text-white uppercase font-bold">VELOCE<span className="text-white/20">.</span></span>
        </div>

        {/* Links (Fluid) */}
        <div className="hidden md:flex items-center gap-16">
          {['Heritage', 'Residences', 'Lifestyle'].map((item, i) => (
            <a 
              key={i} 
              href={`#${item.toLowerCase()}`} 
              className="text-[var(--fs-xs)] uppercase tracking-[0.4em] text-white/60 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
          
          <button 
            className="border border-white/20 px-8 py-3 text-[var(--fs-xs)] uppercase tracking-[0.4em] text-white hover:bg-white hover:text-black transition-all duration-500 rounded-none font-heading"
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Inquire
          </button>
        </div>

        {/* Mobile Toggle Placeholder */}
        <div className="md:hidden">
            <div className="w-8 h-[1px] bg-white mb-2"></div>
            <div className="w-8 h-[1px] bg-white"></div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
