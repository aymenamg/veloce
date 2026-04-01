import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import ResidenceCards from './components/ResidenceCards';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Global ScrollTrigger Refresh
    ScrollTrigger.refresh();
    
    // Add custom cursor effect (Premium touch)
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    const moveCursor = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'none'
      });
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.body.removeChild(cursor);
    };
  }, []);

  return (
    <div className="app-container">
      {/* Custom Cursor Styles */}
      <style>{`
        .custom-cursor {
          position: fixed;
          width: 20px;
          height: 20px;
          background: white;
          border-radius: 50%;
          pointer-events: none;
          mix-blend-mode: difference;
          z-index: 9999;
          transform: translate(-50%, -50%);
        }
      `}</style>

      <Navbar />
      <Hero />
      <Introduction />
      <ResidenceCards />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
