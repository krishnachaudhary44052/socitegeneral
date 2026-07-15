import React from 'react';
import '../Styles/SgInfoCards.css';

export default function SGInfoCards() {
  return (
    <section className="sg-cards-section">
      <div className="sg-cards-container">
        
        {/* About Us Card */}
        <div className="sg-info-card">
          <h2 className="sg-card-title">About us</h2>
          <p className="sg-card-text">
            Societe Generale Global Solution Centre (SG GSC), India, is a global shared 
            services center for the Group and acts as a regional platform for Asia-Pacific. 
            Established in 2000, its centers in Bengaluru and Chennai support the 
            Group's operations globally.
          </p>
          <a href="#about-more" className="sg-card-btn">Read more</a>
        </div>

        {/* Our Services Card */}
        <div className="sg-info-card">
          <h2 className="sg-card-title">Our services</h2>
          <p className="sg-card-text">
            Societe Generale Group, SG GSC, India, provides tailored services across Group 
            entities in the domain of Corporate & Investment Banking, Retail Banking, 
            Specialised Financing & Insurance, Private Banking, and Global Investment 
            Management & Services.
          </p>
          <a href="#services-more" className="sg-card-btn">Read more</a>
        </div>

      </div>
    </section>
  );
}