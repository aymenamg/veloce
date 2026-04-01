import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-morphism py-4' : 'py-8'}`} 
         style={{ paddingRight: '5%', paddingLeft: '5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      
      <div className="logo" style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '0.2em' }}>
        VELOCE<span style={{ color: 'var(--color-accent)' }}>.</span>
      </div>

      {/* Desktop Menu */}
      <div className="nav-links" style={{ display: 'flex', gap: '3rem', alignItems: 'center' }}>
        <a href="#about" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Heritage</a>
        <a href="#residences" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Residences</a>
        <a href="#amenities" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Lifestyle</a>
        <button className="btn-primary" style={{ padding: '0.6rem 1.5rem' }}>Reserve Now</button>
      </div>

      {/* Mobile Menu Icon (Placeholder) */}
      <div className="mobile-toggle" style={{ display: 'none' }}>
        {isMenuOpen ? <X /> : <Menu />}
      </div>
    </nav>
  );
};

export default Navbar;
