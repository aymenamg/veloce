import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MessageCircle } from 'lucide-react';

const FloatingConcierge = () => {
  const btnRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const handleMouseMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      
      gsap.to(btn, {
        x: x * 0.4,
        y: y * 0.4,
        duration: 0.3,
        ease: 'power2.out'
      });
    };

    const handleMouseLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    btn.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      btn.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div 
      className="fixed bottom-10 right-10 z-[100] hidden md:block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <a 
        ref={btnRef}
        href="#" 
        className="relative flex items-center gap-4 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-full group transition-all duration-500 hover:bg-white hover:text-black"
      >
        <div className="bg-white text-black rounded-full p-3 transition-transform duration-500 group-hover:rotate-12">
          <MessageCircle size={20} />
        </div>
        
        <span className={`text-[0.6rem] font-heading uppercase tracking-[0.2em] transition-all duration-500 overflow-hidden ${isHovered ? 'w-32 opacity-100 pr-4' : 'w-0 opacity-0'}`}>
          Private Briefing
        </span>

        {/* Pulse Effect */}
        {!isHovered && (
          <div className="absolute inset-0 rounded-full border border-white opacity-20 animate-ping"></div>
        )}
      </a>
    </div>
  );
};

export default FloatingConcierge;
