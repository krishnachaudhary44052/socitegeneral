import React from 'react';
import '../Styles/SgInitiatives.css';

export default function SGInitiatives() {
  const cards = [
    {
      title: "Smart Sanjeevani Rath",
      subtitle: "Healthcare that moves.",
      desc: "Last-mile healthcare delivery."
    },
    {
      title: "MedExcel Hub",
      subtitle: "Shaping the future of medical education.",
      desc: "Advanced medical learning environments."
    },
    {
      title: "TuHiTu Bliss",
      subtitle: "Integrated healthy ageing and assisted care.",
      desc: "Comprehensive senior healthcare ecosystems."
    }
  ];

  return (
    <section className="sg-initiatives-root">
      <div className="sg-initiatives-container">
        
        {/* ================= SECTION HEADER ================= */}
        <h2 className="sg-initiatives-main-title">FLAGSHIP INITIATIVES</h2>
        <div className="sg-initiatives-red-bar"></div>

        {/* ================= PREMIUM CARDS MATRIX ================= */}
        <div className="sg-initiatives-grid">
          {cards.map((card, index) => (
            <div key={index} className="sg-premium-card-wrapper">
              <h3 className="sg-card-headline">{card.title}</h3>
              <p className="sg-card-subtext-highlight">{card.subtitle}</p>
              <p className="sg-card-editorial-desc">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* ================= ACTION CONVERT TRIGGER ================= */}
        <div className="sg-initiatives-action-row">
          <button className="sg-view-all-pill-btn">
            View All Initiatives
          </button>
        </div>

      </div>
    </section>
  );
}