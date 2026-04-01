import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in title and subtitle
      gsap.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out',
        delay: 0.5
      });

      gsap.from(subRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.8
      });

      // Parallax effect on scroll
      gsap.to('.hero-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero" style={{ height: '100vh', padding: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      
      {/* Background Image with Parallax */}
      <div className="hero-bg" style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '110%', 
        backgroundImage: 'url("/assets/hero.png")', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        zIndex: -1 
      }}>
        {/* Dark Overlay */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.4)' }}></div>
      </div>

      <div className="hero-content" style={{ zIndex: 1 }}>
        <span ref={subRef} className="section-subtitle" style={{ color: 'white', opacity: 0.8 }}>Limited Edition Living</span>
        <h1 ref={titleRef} style={{ fontSize: 'clamp(3rem, 8vw, 10rem)', margin: '1rem 0' }}>
          VELOCE<span style={{ color: 'var(--color-accent)' }}>.</span>
        </h1>
        <div style={{ marginTop: '2rem' }}>
          <button className="btn-primary">Discover the Masterpiece</button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div style={{ position: 'absolute', bottom: '3rem', left: '50%', transform: 'translateX(-50%)', opacity: 0.6, fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.3em' }}>
        Scroll to Explore
      </div>
    </section>
  );
};

export default Hero;
