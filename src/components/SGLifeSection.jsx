import React from 'react';
import '../Styles/SgLifeSection.css';

export default function SGLifeSection() {
  return (
    <section className="sg-life-section">
      <div className="sg-life-container">
        
        {/* Section Heading Title */}
        <h2 className="sg-life-title">Let's Build Better Healthcare Together.</h2>

        {/* High-Quality Office Workspace Asset Box */}
        <div className="sg-life-image-box">
          <img 
            src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=1200" 
            alt="Overview of collaborative office workforce team desks" 
            className="sg-life-img"
          />
        </div>

        {/* Explanatory Core Summary Block */}
        <div className="sg-life-text-content">
          <p className="sg-life-description">
            Whether you're a government agency, healthcare institution, CSR partner, or academic organization, we're ready to collaborate on programmes that create measurable healthcare impact.
          </p>
        </div>

        {/* Centered Read More Pill Controller */}
        <div className="sg-life-action-row">
          <a href="#read-more-life" className="sg-life-btn">Connect With Us</a>
        </div>

      </div>
    </section>
  );
}