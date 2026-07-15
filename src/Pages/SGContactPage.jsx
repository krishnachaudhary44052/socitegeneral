import React from 'react';
import { Link } from 'react-router-dom';
import './SgContactPage.css';
import SGHeader from '../components/Header';
import SGFooter from '../components/Footer';

export default function SGContactPage() {
  return (
    <div className="sg-contact-root">
      {/* Global Application Nav Bar */}
      <SGHeader />

      <main className="sg-contact-main-wrapper">
        <div className="sg-contact-page-container">
          
          {/* ================= BREADCRUMBS ================= */}
          <nav className="sg-contact-breadcrumbs" aria-label="Breadcrumb">
            <span>Societe Generale Global Solution Centre</span>
            <span className="crumb-divider">/</span>
            <span className="active-crumb">Contact</span>
          </nav>

          {/* ================= MAIN TITLE HEADLINE ================= */}
          <h1 className="sg-contact-page-title">CONTACT</h1>
          <div className="sg-contact-red-bar"></div>

          {/* ================= GET IN TOUCH WITH US ================= */}
          <section className="sg-contact-inquiry-section">
            <h2 className="sg-contact-sub-heading">Get in touch with us</h2>
            <div className="sg-journalist-btn-wrapper">
              <button className="sg-journalist-pill-btn">Journalist</button>
            </div>
          </section>

          {/* ================= OUR OFFICES SECTION ================= */}
          <section className="sg-contact-offices-section">
            <h2 className="sg-contact-sub-heading text-large">Our Offices</h2>

            {/* Bangalore Card White Block */}
            <div className="sg-office-info-card">
              <h3 className="sg-card-region-title">Bangalore Offices</h3>
              
              <div className="sg-office-branch-block">
                <h4 className="sg-branch-legal-name">Societe Generale Global Solution Centre Private Limited</h4>
                <p className="sg-branch-address-text">
                  Voyager Building - Floors: Ground, 6, 7A, 7B, 8, 10, 11, 12 & 13<br />
                  Victor Building, 2<sup>nd</sup> Floor<br />
                  Whitefield Road, Ascendas ITPB SEZ, International Tech Park Bangalore Pincode: 560066<br />
                  <span className="sg-contact-highlight">Phone: 080-6731-5000 & 080-6731-7000</span>
                </p>
              </div>

              <div className="sg-office-branch-block border-top-split">
                <h4 className="sg-branch-legal-name">Societe Generale Global Solution Centre Private Limited</h4>
                <p className="sg-branch-address-text">
                  Building 6 Pritech Park SEZ,<br />
                  Block No 12, 7<sup>th</sup> Floor & Block No 12 A, 8<sup>th</sup> Floor<br />
                  Varthur Hobli, Bellandur Village, Bangalore<br />
                  Pincode: 560103<br />
                  <span className="sg-contact-highlight">Phone: 080-2803-7000</span>
                </p>
              </div>
            </div>

            {/* Chennai Card White Block */}
            <div className="sg-office-info-card margin-top-card">
              <h3 className="sg-card-region-title">Chennai Office</h3>
              
              <div className="sg-office-branch-block">
                <h4 className="sg-branch-legal-name">Societe Generale Global Solution Centre Private Limited</h4>
                <p className="sg-branch-address-text">
                  10<sup>th</sup> Floor, Block 2-3, 6<sup>th</sup> Floor & Block 5<br />
                  DLF IT Park SEZ (IT/ITES SEZ), # 1/124, Shivaji Gardens, Nandambakkam (po), Mount Poonamallee Road, Manapakkam, Chennai<br />
                  Pincode: 600 089<br />
                  <span className="sg-contact-highlight">Phone: 044-6602-7000</span>
                </p>
              </div>
            </div>
          </section>

          {/* ================= CONTINUE BROWSING SEGMENT ================= */}
          <section className="sg-continue-browsing-section">
            <h3 className="continue-browsing-headline">Continue browsing</h3>
            <div className="browsing-cards-grid">
              
              {/* Left Navigation Block */}
              <Link to="/" state={{ openMenuAtPanel: 'main' }} className="browsing-nav-card card-left">
                <span className="nav-card-arrow arrow-left">←</span>
                <span className="nav-card-label">Tools</span>
              </Link>

              {/* Right Navigation Block */}
              <Link to="/" state={{ openMenuAtPanel: 'main' }} className="browsing-nav-card card-right">
                <span className="nav-card-label">Locations</span>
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