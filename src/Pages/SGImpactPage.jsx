import React from 'react';
import { Link } from 'react-router-dom';
import './SgImpactPage.css';
import SGHeader from '../components/Header';
import SGFooter from '../components/Footer';

export default function SGImpactPage() {
  const pillars = [
    { title: "Healthcare Access", desc: "Expanding quality healthcare to underserved communities.", icon: "🏥" },
    { title: "Healthcare Capacity", desc: "Strengthening institutions and healthcare professionals.", icon: "🎓" },
    { title: "Digital Innovation", desc: "Improving healthcare delivery through technology.", icon: "💻" },
    { title: "Community Well-being", desc: "Supporting healthier lives through preventive and community healthcare.", icon: "🌱" }
  ];

  const stats = [
    { label: "Healthcare Programmes", val: "45+", icon: "📋" },
    { label: "Communities Reached", val: "500+", icon: "🌍" },
    { label: "Beneficiaries Served", val: "1.2M+", icon: "👥" },
    { label: "Healthcare Professionals Trained", val: "25K+", icon: "👩‍⚕️" },
    { label: "Strategic Partnerships", val: "80+", icon: "🤝" },
    { label: "States Covered", val: "18+", icon: "🗺️" },
    { label: "Healthcare Institutions Supported", val: "120+", icon: "🏢" },
    { label: "Years of Impact", val: "5+", icon: "⏳" }
  ];

  // Configured exactly like the Governance cards structure
  const stories = [
    {
      title: "Smart Sanjeevani Rath",
      tag: "MOBILE HEALTHCARE DELIVERY",
      imgUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&auto=format&fit=crop&q=80",
      description: "Taking healthcare directly to underserved communities. Delivering primary healthcare, diagnostics, emergency response, and preventive care directly to remote populations.",
      meta: "Field Operations Unit"
    },
    {
      title: "MedExcel Hub",
      tag: "ADVANCED MEDICAL EDUCATION",
      imgUrl: "https://images.unsplash.com/photo-1581056704415-a44e4f9da090?w=600&auto=format&fit=crop&q=80",
      description: "Preparing healthcare professionals through advanced clinical education and simulation-based methodologies for institutions.",
      meta: "Capacity Building Division"
    },
    {
      title: "TuHiTu Bliss",
      tag: "INTEGRATED GERIATRIC CARE",
      imgUrl: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&auto=format&fit=crop&q=80",
      description: "Redefining healthy ageing through integrated care, independent living support, rehabilitation, and preventive wellness programs.",
      meta: "Community Health Group"
    }
  ];

  // Configured exactly like the Governance card matrix structure
  const resources = [
    { title: "Annual Reports", category: "OPERATIONAL COMPLIANCE", img: "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600" },
    { title: "Impact Reports", category: "METRICS & EVALUATION", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600" },
    { title: "Research Publications", category: "ACADEMIC INSIGHTS", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600" },
    { title: "Case Studies", category: "PROGRAMMATIC REVIEW", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600" },
    { title: "Programme Briefs", category: "STRATEGIC SPECIFICATIONS", img: "https://images.unsplash.com/photo-1581056704415-a44e4f9da090?w=600" }
  ];

  const galleryItems = [
    { url: "https://images.unsplash.com/photo-1584515901367-f1c21b499332?w=600", alt: "Active field diagnosis" },
    { url: "https://images.unsplash.com/photo-1582750433449-649350146c42?w=600", alt: "Clinical training session" },
    { url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600", alt: "Public health assembly" }
  ];

  return (
    <div className="sg-imp-root">
      <SGHeader />

      {/* ================= HERO BACKDROP SECTION ================= */}
      <div className="sg-imp-hero-banner">
        <div className="sg-imp-hero-overlay">
          <div className="sg-imp-hero-content">
            <nav className="sg-imp-breadcrumbs" aria-label="Breadcrumb">
              <span>FDHS</span>
              <span className="crumb-divider">/</span>
              <span className="active-crumb">Impact</span>
            </nav>
            <h1 className="sg-imp-title">MEASURING IMPACT. STRENGTHENING HEALTHCARE.</h1>
            <div className="sg-imp-red-bar"></div>
            <p className="sg-imp-hero-copy">
              Every programme at FDHS is designed to create measurable outcomes that improve healthcare access, strengthen institutions, and support healthier communities across India.
            </p>
            <a href="#overview-anchor" className="sg-imp-hero-cta">View Our Programmes</a>
          </div>
        </div>
      </div>

      <main className="sg-imp-main-content" id="overview-anchor">
        <div className="sg-imp-page-container">

          {/* ================= IMPACT OVERVIEW (FOUR PILLARS) ================= */}
          <section className="sg-imp-pillars-section">
            <h2 className="sg-imp-sub-title">Impact Beyond Numbers</h2>
            <p className="sg-imp-section-desc">
              At FDHS, impact is measured not only by the number of people reached, but by the strength of healthcare systems, institutions, and communities we help build.
            </p>
            <div className="sg-imp-pillars-grid">
              {pillars.map((pillar, i) => (
                <div key={i} className="sg-imp-pillar-card">
                  <div className="sg-imp-pillar-icon">{pillar.icon}</div>
                  <h3 className="sg-imp-pillar-headline">{pillar.title}</h3>
                  <p className="sg-imp-pillar-body">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ================= IMPACT NUMBERS DOCK MATRIX ================= */}
          <section className="sg-imp-numbers-section">
            <h2 className="sg-imp-sub-title text-center">Impact at a Glance</h2>
            <div className="sg-imp-stats-grid">
              {stats.map((stat, idx) => (
                <div key={idx} className="sg-imp-stat-card">
                  <div className="sg-imp-stat-icon-wrap">{stat.icon}</div>
                  <span className="sg-imp-stat-value">{stat.val}</span>
                  <span className="sg-imp-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
            <p className="sg-imp-numbers-footer-note">
              Every number reflects stronger healthcare systems and better health outcomes.
            </p>
          </section>

          {/* ================= STORIES OF CHANGE (GOVERNANCE STYLED CARD GRID) ================= */}
          <section className="sg-imp-stories-section">
            <h2 className="sg-imp-sub-title">Programmes Creating Real Impact</h2>
            <div className="sg-stories-gov-grid">
              {stories.map((story, index) => (
                <div key={index} className="sg-gov-style-card">
                  <div className="sg-gov-style-card-header">
                    <span className="sg-gov-style-card-tag">{story.tag}</span>
                  </div>
                  <div className="sg-gov-style-card-media-frame">
                    <img src={story.imgUrl} alt={story.title} className="sg-gov-style-card-inline-img" />
                  </div>
                  <div className="sg-gov-style-card-body">
                    <h3 className="sg-gov-style-card-title">{story.title}</h3>
                    <p className="sg-gov-style-card-desc">{story.description}</p>
                  </div>
                  <div className="sg-gov-style-card-footer">
                    <span className="sg-gov-style-card-meta">{story.meta}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="sg-stories-center-action">
              <Link to="/" className="sg-stories-global-btn">Explore All Programmes</Link>
            </div>
          </section>

          {/* ================= REPORTS & PUBLICATIONS (GOVERNANCE STYLED CARD GRID) ================= */}
          <section className="sg-imp-resources-section">
            <h2 className="sg-imp-sub-title">Transparency Through Accountability</h2>
            <p className="sg-imp-section-desc">
              We believe measurable impact should be supported by transparent reporting and continuous learning.
            </p>
            <div className="sg-resources-gov-grid">
              {resources.map((res, index) => (
                <div key={index} className="sg-gov-style-card">
                  <div className="sg-gov-style-card-header">
                    <span className="sg-gov-style-card-tag">{res.category}</span>
                  </div>
                  <div className="sg-gov-style-card-media-frame">
                    <img src={res.img} alt={res.title} className="sg-gov-style-card-inline-img" />
                  </div>
                  <div className="sg-gov-style-card-body">
                    <h3 className="sg-gov-style-card-title">{res.title}</h3>
                  </div>
                  <div className="sg-gov-style-card-footer">
                    <Link to="/" className="sg-gov-style-card-action-link">View Report →</Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ================= FINAL EVIDENCE PICTURE GALLERY ================= */}
          <section className="sg-imp-gallery-section">
            <h2 className="sg-imp-sub-title">Field Verification Gallery</h2>
            <div className="sg-imp-gallery-matrix">
              {galleryItems.map((img, index) => (
                <div key={index} className="sg-imp-gallery-frame">
                  <img src={img.url} alt={img.alt} className="sg-imp-gallery-element" />
                </div>
              ))}
            </div>
          </section>

          {/* ================= CONTINUE BROWSING MODULE ================= */}
          <section className="sg-continue-browsing-section">
            <h3 className="continue-browsing-headline">Continue browsing</h3>
            <div className="browsing-cards-grid">
              <Link to="/" className="browsing-nav-card card-left">
                <span className="nav-card-arrow arrow-left">←</span>
                <span className="nav-card-label">Home</span>
              </Link>
              <Link to="/SGContactPage" className="browsing-nav-card card-right">
                <span className="nav-card-label">Contact us</span>
                <span className="nav-card-arrow arrow-right">→</span>
              </Link>
            </div>
          </section>

        </div>
      </main>

      <SGFooter />
    </div>
  );
}