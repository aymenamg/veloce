import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#000', borderTop: '1px solid var(--color-border)', padding: '5rem 5% 2rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>VELOCE<span style={{ color: 'var(--color-accent)' }}>.</span></h3>
            <p style={{ color: 'var(--color-subtext)', fontSize: '0.8rem', lineHeight: '1.8' }}>
              The first residence of its kind. <br />
              Business Bay, Dubai, UAE.
            </p>
          </div>
          
          <div>
            <h4 style={{ fontSize: '0.8rem', marginBottom: '1.5rem', color: 'white' }}>Navigation</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '1rem' }}>
              <li><a href="#about" style={{ fontSize: '0.8rem', color: 'var(--color-subtext)' }}>Heritage</a></li>
              <li><a href="#residences" style={{ fontSize: '0.8rem', color: 'var(--color-subtext)' }}>Residences</a></li>
              <li><a href="#amenities" style={{ fontSize: '0.8rem', color: 'var(--color-subtext)' }}>Lifestyle</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.8rem', marginBottom: '1.5rem', color: 'white' }}>Connect</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a href="#" style={{ fontSize: '0.8rem', color: 'var(--color-subtext)' }}>Instagram</a>
              <a href="#" style={{ fontSize: '0.8rem', color: 'var(--color-subtext)' }}>Twitter / X</a>
              <a href="#" style={{ fontSize: '0.8rem', color: 'var(--color-subtext)' }}>LinkedIn</a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '0.7rem', color: 'var(--color-subtext)' }}>© 2026 VELOCE Residences. All Rights Reserved.</p>
          <p style={{ fontSize: '0.7rem', color: 'var(--color-subtext)' }}>Developed with Excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
