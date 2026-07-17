import React, { useEffect, useRef } from 'react';
import '../Styles/SgPartners.css';

export default function SGPartners() {
  const sectionRef = useRef(null);

  const partners = [
    { name: "Global Health Alliance", type: "Strategic Partner", logo: "🤝" },
    { name: "Tech Mahindra", type: "Technology Ecosystem", logo: "💻" },
    { name: "Apollo Hospitals", type: "Clinical Network", logo: "🏥" },
    { name: "LEED Certification", type: "Gold Standard Recognition", logo: "🏅" },
    { name: "CSR India Excellence", type: "National Award 2025", logo: "🏆" },
    { name: "Digital India Initiative", type: "National Ecosystem", logo: "🇮🇳" }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-animated');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current.querySelectorAll('.sg-partner-card');
    cards.forEach((card) => observer.observe(card));

    return () => cards.forEach((card) => observer.unobserve(card));
  }, []);

  return (
    <section className="sg-partners-root" ref={sectionRef}>
      <div className="sg-partners-container">
        
        {/* ================= SECTION HEADER ================= */}
        <h2 className="sg-partners-main-title">PARTNERS & RECOGNITIONS</h2>
        <div className="sg-partners-red-bar"></div>

        {/* ================= MODULAR LOGO MATRIX ================= */}
        <div className="sg-partners-grid">
          {partners.map((item, index) => (
            <div 
              key={index} 
              className="sg-partner-card" 
              style={{ '--animation-order': index }}
            >
              <div className="sg-partner-logo-wrapper">
                {/* Replace icon text with <img src={item.imgUrl} /> as needed */}
                <span className="sg-partner-placeholder-icon">{item.logo}</span>
              </div>
              <div className="sg-partner-details">
                <h3 className="sg-partner-name">{item.name}</h3>
                <p className="sg-partner-type">{item.type}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}