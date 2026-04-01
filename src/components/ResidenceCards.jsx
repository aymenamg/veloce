import React from 'react';

const ResidenceCards = () => {
  const residences = [
    {
      title: "The Masterpiece",
      subtitle: "8 Bedroom Penthouse",
      image: "/assets/interior.png",
      details: ["Private Infinity Pool", "360° Dubai Views", "Exclusive Lift Access"]
    },
    {
      title: "The Distinction",
      subtitle: "5 Bedroom Sky Home",
      image: "/assets/hero.png", // Reusing hero for now
      details: ["Floor-to-Ceiling Windows", "Italian Marble Finishes", "Custom Automation"]
    },
    {
      title: "The Design",
      subtitle: "3 Bedroom Atelier",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2070", // Fallback high-quality image
      details: ["Bespoke Interior Options", "Dual Balconies", "Smart Living Features"]
    }
  ];

  return (
    <section id="residences" style={{ backgroundColor: 'var(--color-bg)', padding: '10rem 5%' }}>
      <div className="container">
        <span className="section-subtitle">The Collection</span>
        <h2 className="section-title">Residences<span style={{ color: 'var(--color-accent)' }}>.</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', marginTop: '5rem' }}>
          {residences.map((res, i) => (
            <div key={i} className="residence-card" style={{ cursor: 'pointer', transition: 'transform 0.5s var(--transition-smooth)' }}>
              <div style={{ position: 'relative', overflow: 'hidden', height: '500px', marginBottom: '2rem' }}>
                <img src={res.image} alt={res.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }} 
                     onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'} 
                     onMouseOut={(e) => e.target.style.transform = 'scale(1)'} />
                <div className="glass-morphism" style={{ position: 'absolute', bottom: '0', left: '0', width: '100%', padding: '2rem', border: 'none' }}>
                  <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{res.title}</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-accent)', textTransform: 'uppercase', marginTop: '0.5rem' }}>{res.subtitle}</p>
                </div>
              </div>
              
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {res.details.map((detail, idx) => (
                  <li key={idx} style={{ fontSize: '0.9rem', color: 'var(--color-subtext)', marginBottom: '0.8rem', display: 'flex', alignItems: 'center' }}>
                    <span style={{ width: '15px', height: '1px', background: 'var(--color-accent)', marginRight: '1rem' }}></span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResidenceCards;
