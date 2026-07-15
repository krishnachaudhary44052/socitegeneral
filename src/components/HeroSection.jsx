import React from 'react';
import '../Styles/HeroSection.css';

export default function SGHero() {
  return (
    <div className="sg-hero-wrapper">
      
      {/* Main Banner Body */}
      <main className="sg-hero-canvas">
        <div className="sg-hero-image-overlay-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600" 
            alt="Collaborative technical corporate business team meeting" 
            className="sg-hero-bg-media" 
          />
        </div>

        {/* Floating Dark Core Information Panel */}
        <div className="sg-floating-info-card">
          <h1 className="sg-hero-heading">
            SOCIETE GENERALE <br />
            GLOBAL SOLUTION <br />
            CENTRE
          </h1>
          <div className="sg-title-accent-underline"></div>
        </div>
      </main>

      {/* Description Block Centered Underneath */}
      <section className="sg-description-footer-bar">
        <p className="sg-desc-text">
          Societe Generale Global Solution Centre (SG GSC), India is a global shared services center for the
        </p>
      </section>

    </div>
  );
}