import React from 'react';
import { Link } from 'react-router-dom';
import './SGLifePage.css';
import SGHeader from '../components/Header';
import SGFooter from '../components/Footer';

export default function SGLifePage() {
  return (
    <div className="sg-life-root">
      {/* Global Navigation Header */}
      <SGHeader />

      <main className="sg-life-main-wrapper">
        <div className="sg-life-page-container">
          
          {/* ================= BREADCRUMBS ================= */}
          <nav className="sg-life-breadcrumbs" aria-label="Breadcrumb">
            <span>Societe Generale Global Solution Centre</span>
            <span className="crumb-divider">/</span>
            <span className="active-crumb">Life at SG GSC INDIA</span>
          </nav>

          {/* ================= MAIN HERO HEADLINE ================= */}
          <h1 className="sg-life-page-title">LIFE AT SG GSC INDIA</h1>
          <div className="sg-life-red-bar"></div>

          {/* ================= INTRODUCTORY PARAGRAPH ================= */}
          <section className="sg-life-intro-block">
            <p>
              At SG Global Solution Centre we wish to combine the stability and confidence of 
              a large firm , with the agility and vitality of a nimble one: where our best people 
              are focused on creating winning strategies that add new value to our customers 
              and new business models that provide a competitive advantage.
            </p>
          </section>

          {/* ================= VIDEOS SECTION: LIFE IN MOTION ================= */}
          <section className="sg-life-media-section">
            <h2 className="sg-life-section-heading">Life in Motion</h2>
            <div className="sg-life-video-grid">
              {/* Video Card 1 */}
              <div className="sg-video-card">
                <video controls width="100%">
                  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              {/* Video Card 2 */}
              <div className="sg-video-card">
                <video controls width="100%">
                  <source src="https://www.w3schools.com/html/movie.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </section>

          {/* ================= GALLERY SECTION: LIFE IN PICTURES ================= */}
          <section className="sg-life-media-section">
            <h2 className="sg-life-section-heading">Life in Pictures</h2>
            <div className="sg-life-gallery-grid">
              <div className="sg-gallery-item">
                <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600" alt="Workforce community assembly" />
              </div>
              <div className="sg-gallery-item">
                <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=600" alt="Exhibition floor stall display" />
              </div>
              <div className="sg-gallery-item">
                <img src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600" alt="Corporate stage celebration event" />
              </div>
              <div className="sg-gallery-item">
                <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600" alt="Team dance performance" />
              </div>
              <div className="sg-gallery-item">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600" alt="Office production floor bays" />
              </div>
              <div className="sg-gallery-item">
                <img src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=600" alt="Marathon running track event" />
              </div>
            </div>
          </section>

          {/* ================= ADDED: CONTINUE BROWSING SEGMENT ================= */}
          <section className="sg-continue-browsing-section">
            <h3 className="continue-browsing-headline">Continue browsing</h3>
            <div className="browsing-cards-grid">
              
              {/* Left Navigation Block: Careers */}
              <Link to="/" state={{ openMenuAtPanel: 'careers' }} className="browsing-nav-card card-left">
                <span className="nav-card-arrow arrow-left">←</span>
                <span className="nav-card-label">Careers</span>
              </Link>

              {/* Right Navigation Block: Contact */}
              <Link to="/" state={{ openMenuAtPanel: 'main' }} className="browsing-nav-card card-right">
                <span className="nav-card-label">Contact</span>
                <span className="nav-card-arrow arrow-right">→</span>
              </Link>

            </div>
          </section>

        </div>
      </main>

      {/* Global Application Footer */}
      <SGFooter />
    </div>
  );
}