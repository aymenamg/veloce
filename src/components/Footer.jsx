import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black py-24 px-6 border-t border-white/20 selection:bg-white selection:text-black relative">
      <div className="container max-w-7xl mx-auto relative z-10">
        
        {/* Top Section: Trust Badges (Absolute White) */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 pb-24 border-b border-white/20 mb-24">
          <div className="flex flex-wrap justify-center md:justify-start gap-16 opacity-30 group transition-all duration-700 hover:opacity-100">
             <div className="flex flex-col items-center gap-2">
                 <span className="text-white font-heading text-[10px] tracking-[0.5em] uppercase font-bold">RERA</span>
                 <span className="text-white text-[var(--fs-xs)] tracking-[0.3em] uppercase underline underline-offset-4">Registered</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                 <span className="text-white font-heading text-[10px] tracking-[0.5em] uppercase font-bold">ISO 9001</span>
                 <span className="text-white text-[var(--fs-xs)] tracking-[0.3em] uppercase underline underline-offset-4">Certified</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                 <span className="text-white font-heading text-[10px] tracking-[0.5em] uppercase font-bold">BREEAM</span>
                 <span className="text-white text-[var(--fs-xs)] tracking-[0.3em] uppercase underline underline-offset-4">Excellent</span>
             </div>
          </div>
          
          <div className="text-center md:text-right">
             <h4 className="text-white font-heading text-[var(--fs-md)] uppercase tracking-widest mb-2 font-bold">Veloce Towers<span className="text-white">.</span></h4>
             <p className="text-white text-[10px] uppercase tracking-[0.6em] font-bold">Business Bay, Dubai, UAE</p>
          </div>
        </div>

        {/* Middle Section: Binary Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-white font-heading text-[var(--fs-lg)] uppercase mb-8 tracking-tighter">VELOCE<span className="text-white">.</span></h2>
            <p className="text-white font-body text-[var(--fs-base)] leading-relaxed max-w-sm font-bold uppercase tracking-wider">
              The first automotive-inspired residential masterpiece. Redefining the intersection of luxury, motion, and architectural presence.
            </p>
          </div>
          
          <div className="flex flex-col gap-8">
            <span className="text-white font-heading text-[10px] tracking-[0.6em] uppercase mb-4 opacity-40 font-bold">Discovery</span>
            <a href="#about" className="text-white text-[var(--fs-sm)] uppercase tracking-[0.3em] hover:italic transition-all duration-300 font-bold">Heritage</a>
            <a href="#residences" className="text-white text-[var(--fs-sm)] uppercase tracking-[0.3em] hover:italic transition-all duration-300 font-bold">Residences</a>
            <a href="#lifestyle" className="text-white text-[var(--fs-sm)] uppercase tracking-[0.3em] hover:italic transition-all duration-300 font-bold">Lifestyle</a>
          </div>

          <div className="flex flex-col gap-8">
            <span className="text-white font-heading text-[10px] tracking-[0.6em] uppercase mb-4 opacity-40 font-bold">Connect</span>
            <a href="#" className="text-white text-[var(--fs-sm)] uppercase tracking-[0.3em] hover:italic transition-all duration-300 font-bold">Instagram</a>
            <a href="#" className="text-white text-[var(--fs-sm)] uppercase tracking-[0.3em] hover:italic transition-all duration-300 font-bold">LinkedIn</a>
            <a href="#contact" className="text-white text-[var(--fs-sm)] uppercase tracking-[0.3em] hover:italic transition-all duration-300 font-bold">Inquire</a>
          </div>
        </div>

        {/* Bottom Section: Legal */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/20">
          <p className="text-white/40 text-[10px] uppercase tracking-[0.6em] font-bold">
            © 2026 VELOCE DEVELOPMENTS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-12">
            <a href="#" className="text-white/40 text-[10px] uppercase tracking-[0.3em] hover:text-white transition-colors font-bold">Privacy Policy</a>
            <a href="#" className="text-white/40 text-[10px] uppercase tracking-[0.3em] hover:text-white transition-colors font-bold">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
