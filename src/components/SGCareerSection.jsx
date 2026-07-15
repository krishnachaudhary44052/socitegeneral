import React from 'react';
import '../Styles/SGCareerSection.css';

export default function SGCareerSection() {
  return (
    <section className="sg-career-section">
      <div className="sg-career-container">
        
        {/* Section Heading */}
        <h2 className="sg-career-title">Career</h2>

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
            Societe Generale Global Solution Centre is associated with a 161-year-old legacy and fortitude that 
            comes from having endured tough times and emerging unscathed. What sets us apart is the clarity 
            with which we define the roles and responsibilities, as well as the career progression of the 
            individuals who join us.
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