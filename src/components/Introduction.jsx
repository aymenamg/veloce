import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Introduction = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal text lines on scroll
      gsap.from('.reveal-text', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: false,
          toggleActions: 'play none none reverse'
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" style={{ backgroundColor: 'var(--color-bg)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '10rem 5%' }}>
      
      <div className="container" style={{ maxWidth: '900px' }}>
        <span className="section-subtitle">The Legacy</span>
        <h2 className="section-title reveal-text" style={{ fontSize: 'clamp(2rem, 4vw, 4rem)', lineHeight: '1.2' }}>
          Where Speed Meets <br />
          <span style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>Infinite Elegance.</span>
        </h2>
        
        <p className="reveal-text" style={{ fontSize: '1.1rem', color: 'var(--color-subtext)', lineHeight: '1.8', marginTop: '3rem', maxWidth: '700px', margin: '3rem auto' }}>
          VELOCE is an architectural masterpiece designed for those who live life at a different tempo. 
          A fusion of automotive fluidity and structural grandeur, rising in the heart of Dubai.
        </p>

        <div className="reveal-text" style={{ marginTop: '4rem' }}>
          <div style={{ width: '1px', height: '100px', background: 'var(--color-border)', margin: '0 auto' }}></div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
