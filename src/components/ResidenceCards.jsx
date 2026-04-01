import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const ResidenceCards = () => {
  const sectionRef = useRef(null);
  const residences = [
    {
      title: "The Masterpiece",
      subtitle: "8 Bedroom Penthouse",
      image: "/assets/hero_sapphire.png",
      details: ["Private Infinity Pool", "360° Dubai Views", "Exclusive Lift Access"],
      scarcity: "Only 1 Remaining"
    },
    {
      title: "The Distinction",
      subtitle: "5 Bedroom Sky Home",
      image: "/assets/interior.png",
      details: ["Floor-to-Ceiling Windows", "Italian Marble Finishes", "Custom Automation"],
      scarcity: "92% Reserved"
    },
    {
      title: "The Design",
      subtitle: "3 Bedroom Atelier",
      image: "/assets/hero_sunset.png",
      details: ["Bespoke Interior Options", "Dual Balconies", "Smart Living Features"],
      scarcity: "Limited Series"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.modern-card', {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="residences" className="bg-black py-24 px-6 md:py-60 selection:bg-white selection:text-black">
      
      <div className="container max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div>
            <span className="section-subtitle block text-[var(--fs-xs)] uppercase tracking-[1em] text-white/60 mb-6 font-heading font-bold">Private Collection</span>
            <h2 className="section-title text-[var(--fs-lg)] md:text-[var(--fs-xl)] font-heading leading-none uppercase tracking-tighter text-white">Residences<span className="text-white">.</span></h2>
          </div>
          <div className="flex gap-4 pb-4">
            <div className="w-16 h-[2px] bg-white"></div>
            <span className="text-white text-[10px] uppercase tracking-[0.6em] font-heading font-bold">Exclusive Tiers</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {residences.map((res, i) => (
            <Card key={i} className="modern-card bg-black border border-white/20 rounded-none shadow-none group overflow-hidden cursor-none">
              <CardHeader className="p-0 mb-10 overflow-hidden relative aspect-[4/5] bg-black border-b border-white/20 text-white">
                <img 
                  src={res.image} 
                  alt={res.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110" 
                />
                
                {/* 10k High-Contrast Scarcity Badge */}
                <div className="absolute top-6 right-6 z-20 px-4 py-2 bg-black border border-white rounded-none text-[10px] uppercase tracking-[0.3em] text-white font-heading font-bold">
                  {res.scarcity}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                {/* 10k PHYSICAL INVERSION BUTTON */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
                  <button className="px-12 py-5 bg-white text-black font-heading text-[10px] uppercase tracking-[0.6em] font-bold shadow-2xl hover:bg-black hover:text-white transition-colors duration-500 border border-white">
                    Inquire
                  </button>
                </div>

                <div className="absolute bottom-10 left-10 z-10 transition-transform duration-700 group-hover:-translate-y-4">
                  <h3 className="text-[var(--fs-md)] font-heading uppercase text-white mb-2 tracking-widest">{res.title}</h3>
                  <p className="text-[10px] tracking-[0.6em] uppercase font-heading text-white/60 font-bold">{res.subtitle}</p>
                </div>
              </CardHeader>
              <CardContent className="px-10 pb-12 bg-black">
                <ul className="space-y-6">
                  {res.details.map((detail, idx) => (
                    <li key={idx} className="text-white text-[var(--fs-sm)] uppercase tracking-[0.3em] flex items-center gap-6 font-medium">
                      <div className="w-10 h-[1px] bg-white transition-all duration-500 group-hover:w-16"></div>
                      {detail}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResidenceCards;
