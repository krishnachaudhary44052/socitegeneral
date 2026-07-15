import React from 'react';
import '../Styles/SGLifeSection.css';

export default function SGLifeSection() {
  return (
    <section className="sg-life-section">
      <div className="sg-life-container">
        
        {/* Section Heading Title */}
        <h2 className="sg-life-title">Life at SG GSC India</h2>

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
            At SG Global Solution Centre we wish to combine the stability and confidence of a large firm , 
            with the agility and vitality of a nimble one: where are best people are focused on creating 
            winning strategies that add new value to our customers and new business models that provide a 
            competitive advantage.
          </p>
        </div>

        {/* Centered Read More Pill Controller */}
        <div className="sg-life-action-row">
          <a href="#read-more-life" className="sg-life-btn">Read more</a>
        </div>

      </div>
    </section>
  );
}