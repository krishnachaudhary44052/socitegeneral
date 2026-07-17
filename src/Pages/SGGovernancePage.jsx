import React from 'react';
import { Link } from 'react-router-dom';
import './SgGovernancePage.css';
import SGHeader from '../components/Header';
import SGFooter from '../components/Footer';

export default function SGGovernancePage() {
  const complianceItems = [
    {
      title: "Section 8 Incorporation",
      category: "REGISTRATION & COMPLIANCE",
      imgUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80",
      description: "Officially registered under the Companies Act as a non-profit entity dedicated exclusively to the advancement of healthcare delivery systems.",
      meta: "Ministry of Corporate Affairs"
    },
    {
      title: "12A & 80G Certifications",
      category: "TAX EXEMPTION STATUS",
      imgUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80",
      description: "Maintains full regulatory approval for tax-exempt operations, guaranteeing institutional financial transparency and integrity.",
      meta: "Income Tax Department"
    },
    {
      title: "Institutional Review Board",
      category: "GOVERNANCE & ETHICS",
      imgUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80",
      description: "Independent oversight committee framework guaranteeing compliance, data safety, and ethical protocols across all public health deployment modules.",
      meta: "Internal Advisory Deck"
    }
  ];

  const galleryImages = [
    { url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600", alt: "Institutional summit gallery 1" },
    { url: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600", alt: "Compliance verification briefing 2" },
    { url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600", alt: "Corporate transparent board audit 3" }
  ];

  return (
    <div className="sg-gov-root">
      {/* Universal Navigation Header */}
      <SGHeader />

      {/* ================= HERO BACKDROP SECTION ================= */}
      <div className="sg-gov-hero-banner">
        <div className="sg-gov-hero-overlay">
          <div className="sg-gov-hero-content">
            <nav className="sg-gov-breadcrumbs" aria-label="Breadcrumb">
              <span>FDHS</span>
              <span className="crumb-divider">/</span>
              <span>About us</span>
              <span className="crumb-divider">/</span>
              <span className="active-crumb">Governance</span>
            </nav>
            <h1 className="sg-gov-title">GOVERNANCE & TRANSPARENCY</h1>
            <div className="sg-gov-red-bar"></div>
          </div>
        </div>
      </div>

      <main className="sg-gov-main-content">
        <div className="sg-gov-page-container">

          {/* ================= EDITORIAL INTRO COPY BLOCK ================= */}
          <section className="sg-gov-intro-block">
            <h2 className="sg-gov-subtitle">Built on Trust and Accountability</h2>
            <p className="sg-gov-copytext">
              As a professionally managed Section 8 organization, FDHS upholds the highest standards of governance, 
              transparency, and compliance. Our certifications, registrations, and institutional practices reflect 
              our commitment to responsible healthcare delivery.
            </p>
          </section>

          {/* ================= MODULAR COMPLIANCE CARDS TRACK ================= */}
          <section className="sg-gov-compliance-section">
            <div className="sg-gov-compliance-grid">
              {complianceItems.map((item, index) => (
                <div key={index} className="sg-gov-compliance-card">
                  <div className="sg-gov-card-header">
                    <span className="sg-gov-card-tag">{item.category}</span>
                  </div>
                  <div className="sg-gov-card-media-frame">
                    <img src={item.imgUrl} alt={item.title} className="sg-gov-card-inline-img" />
                  </div>
                  <div className="sg-gov-card-body">
                    <h3 className="sg-gov-card-title">{item.title}</h3>
                    <p className="sg-gov-card-desc">{item.description}</p>
                  </div>
                  <div className="sg-gov-card-footer">
                    <span className="sg-gov-card-meta">{item.meta}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ================= ADDED: EVIDENCE & AUDIT GALLERY MATRIX ================= */}
          <section className="sg-gov-gallery-section">
            <h2 className="sg-gov-gallery-title">Verification & Audit Records</h2>
            <div className="sg-gov-gallery-grid">
              {galleryImages.map((image, index) => (
                <div key={index} className="sg-gov-gallery-item">
                  <img src={image.url} alt={image.alt} className="sg-gov-gallery-img" />
                </div>
              ))}
            </div>
          </section>

          {/* ================= CONTINUE BROWSING MODULE ================= */}
          <section className="sg-continue-browsing-section">
            <h3 className="continue-browsing-headline">Continue browsing</h3>
            <div className="browsing-cards-grid">
              <Link to="/SGLeadershipPage" className="browsing-nav-card card-left">
                <span className="nav-card-arrow arrow-left">←</span>
                <span className="nav-card-label">Leadership</span>
              </Link>
              <Link to="/SGContactPage" className="browsing-nav-card card-right">
                <span className="nav-card-label">Contact us</span>
                <span className="nav-card-arrow arrow-right">→</span>
              </Link>
            </div>
          </section>

        </div>
      </main>

      {/* Universal Page Footer */}
      <SGFooter />
    </div>
  );
}