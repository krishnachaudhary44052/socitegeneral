import React from 'react';
import '../Styles/SgCareerSection.css';

export default function SGCareerSection() {
  return (
    <section className="sg-career-section">
      <div className="sg-career-container">
        
        {/* Section Heading */}
        <h2 className="sg-career-title">Growing Through Collaboration</h2>

        {/* Network / Career Themed Banner Image */}
        <div className="sg-career-image-box">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200" 
            alt="Connected professional network visualization" 
            className="sg-career-img"
          />
        </div>

        {/* Content Description Box */}
        <div className="sg-career-text-content">
          <p className="sg-career-description">
            Strong partnerships are at the heart of everything we do. Together with governments, healthcare institutions, academic organizations, technology partners, and corporate CSR leaders, we are building stronger healthcare systems for the future.
          </p>
        </div>

        {/* Centered Action Button Block */}
        <div className="sg-career-action-row">
          <a href="#apply-positions" className="sg-career-btn">
            Apply now for open positions
          </a>
        </div>

      </div>
    </section>
  );
}