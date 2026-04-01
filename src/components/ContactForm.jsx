import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', interest: 'masterpiece' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Mock success feedback
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" style={{ backgroundColor: '#000', padding: '10rem 5%' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <span className="section-subtitle">Inquire</span>
        <h2 className="section-title">Enquire Now<span style={{ color: 'var(--color-accent)' }}>.</span></h2>

        {submitted ? (
          <div className="glass-morphism" style={{ padding: '4rem', textAlign: 'center', transition: 'all 0.5s ease' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Interest Registered</h3>
            <p style={{ color: 'var(--color-subtext)' }}>Our specialists will reach out to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '2rem', marginTop: '4rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <input type="text" placeholder="Full Name" required 
                     style={{ background: 'none', border: 'none', borderBottom: '1px solid var(--color-border)', padding: '1.5rem 0', color: 'white', fontSize: '1rem', outline: 'none' }} />
              <input type="email" placeholder="Email Address" required 
                     style={{ background: 'none', border: 'none', borderBottom: '1px solid var(--color-border)', padding: '1.5rem 0', color: 'white', fontSize: '1rem', outline: 'none' }} />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <input type="tel" placeholder="Phone Number" required 
                     style={{ background: 'none', border: 'none', borderBottom: '1px solid var(--color-border)', padding: '1.5rem 0', color: 'white', fontSize: '1rem', outline: 'none' }} />
              <select style={{ background: 'none', border: 'none', borderBottom: '1px solid var(--color-border)', padding: '1.5rem 0', color: 'gray', fontSize: '1rem', outline: 'none' }}>
                <option value="masterpiece">Register Interest for The Masterpiece</option>
                <option value="distinction">Register Interest for The Distinction</option>
                <option value="design">Register Interest for The Design</option>
              </select>
            </div>

            <div style={{ marginTop: '3rem' }}>
              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1.5rem' }}>Submit Inquiry</button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default ContactForm;
