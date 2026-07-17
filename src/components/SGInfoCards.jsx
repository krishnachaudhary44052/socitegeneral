import React from 'react';
import '../Styles/SgInfoCards.css';

export default function SGInfoCards() {
  return (
    <section className="sg-cards-section">
      <div className="sg-cards-container">
        
        {/* About Us Card */}
        <div className="sg-info-card">
          <h2 className="sg-card-title">Strengthening Healthcare Systems. Creating Lasting Impact.</h2>
          <p className="sg-card-text">
            The Federation of Digital Health Sciences (FDHS) is a Section 8 healthcare organization dedicated to strengthening healthcare through innovation, strategic partnerships, and technology-enabled programmes that improve lives and build resilient communities.
          </p>
          <a href="#about-more" className="sg-card-btn">Read more</a>
        </div>

        {/* Our Services Card */}
        <div className="sg-info-card">
          <h2 className="sg-card-title">Healthcare with Purpose. Partnerships with Impact.</h2>
          <p className="sg-card-text">
            FDHS was established with a simple belief—that meaningful healthcare transformation happens when innovation, collaboration, and implementation come together.
Today, we work alongside governments, healthcare institutions, academia, corporates, and communities to deliver programmes that improve healthcare access, strengthen capacity, and create measurable impact across India.

          </p>
          <a href="#services-more" className="sg-card-btn">Read more</a>
        </div>

      </div>
    </section>
  );
}