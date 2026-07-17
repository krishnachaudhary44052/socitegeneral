import React from 'react';
import { Link } from 'react-router-dom';
import './SgInsightsPage.css';
import SGHeader from '../components/Header';
import SGFooter from '../components/Footer';

export default function SGInsightsPage() {
  const featuredArticles = [
    {
      title: "The Future of Mobile Healthcare",
      tag: "MOBILE HEALTHCARE",
      imgUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&auto=format&fit=crop&q=80",
      description: "Delivering quality healthcare beyond traditional boundaries through scalable technology and vehicle-based care assets.",
      meta: "Thought Leadership"
    },
    {
      title: "Strengthening Public Health Systems",
      tag: "PUBLIC HEALTH",
      imgUrl: "https://images.unsplash.com/photo-1584515901367-f1c21b499332?w=600&auto=format&fit=crop&q=80",
      description: "Building resilient healthcare through collaboration, national infrastructure optimizations, and innovation.",
      meta: "Policy Insights"
    },
    {
      title: "Reimagining Medical Education",
      tag: "MEDICAL EDUCATION",
      imgUrl: "https://images.unsplash.com/photo-1581056704415-a44e4f9da090?w=600&auto=format&fit=crop&q=80",
      description: "Preparing healthcare professionals for tomorrow's challenges through advanced simulation environments and clinical training systems.",
      meta: "Capacity Building"
    },
    {
      title: "Digital Health for Better Outcomes",
      tag: "DIGITAL HEALTH",
      imgUrl: "https://images.unsplash.com/photo-1605684954278-9f17a26ce30b?w=600&auto=format&fit=crop&q=80",
      description: "Technology enabling accessible, connected healthcare ecosystems via cloud medical informatics frameworks.",
      meta: "Innovation Focus"
    }
  ];

  const focusAreas = [
    { title: "Public Health", icon: "🌍" },
    { title: "Digital Health", icon: "💻" },
    { title: "Medical Education", icon: "🎓" },
    { title: "Preventive Healthcare", icon: "🌱" },
    { title: "Community Health", icon: "👥" },
    { title: "Healthy Ageing", icon: "⏳" },
    { title: "Healthcare Innovation", icon: "💡" },
    { title: "Policy & Partnerships", icon: "🤝" }
  ];

  const resources = [
    { title: "Annual Reports", category: "ANNUAL FILINGS", img: "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600" },
    { title: "Impact Reports", category: "METRIC OVERVIEWS", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600" },
    { title: "Research Publications", category: "ACADEMIC PAPERS", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600" },
    { title: "Case Studies", category: "PROGRAM PERFORMANCE", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600" },
    { title: "Programme Briefs", category: "STRATEGIC OVERVIEWS", img: "https://images.unsplash.com/photo-1581056704415-a44e4f9da090?w=600" }
  ];

  const galleryItems = [
    { url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600", alt: "Healthcare Innovation Summit" },
    { url: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600", alt: "Thought Leadership Briefing" },
    { url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600", alt: "Strategic Planning Seminar" }
  ];

  return (
    <div className="sg-ins-root">
      <SGHeader />

      {/* ================= HERO BACKDROP SECTION ================= */}
      <div className="sg-ins-hero-banner">
        <div className="sg-ins-hero-overlay">
          <div className="sg-ins-hero-content">
            <nav className="sg-ins-breadcrumbs" aria-label="Breadcrumb">
              <span>FDHS</span>
              <span className="crumb-divider">/</span>
              <span className="active-crumb">Insights</span>
            </nav>
            <h1 className="sg-ins-title">IDEAS THAT SHAPE BETTER HEALTHCARE</h1>
            <div className="sg-ins-red-bar"></div>
            <p className="sg-ins-hero-copy">
              Discover perspectives, research, and practical insights that reflect our commitment to strengthening healthcare systems, advancing innovation, and creating sustainable impact.
            </p>
            <a href="#perspectives-anchor" className="sg-ins-hero-cta">Explore Insights</a>
          </div>
        </div>
      </div>

      <main className="sg-ins-main-content" id="perspectives-anchor">
        <div className="sg-ins-page-container">

          {/* ================= FEATURED PERSPECTIVES (GOVERNANCE STYLED GRID) ================= */}
          <section className="sg-ins-articles-section">
            <h2 className="sg-ins-sub-title">Featured Perspectives</h2>
            <p className="sg-ins-section-desc">
              Expert views, programme experiences, and emerging healthcare trends that inspire better decisions and stronger healthcare systems.
            </p>
            <div className="sg-articles-gov-grid">
              {featuredArticles.map((article, index) => (
                <div key={index} className="sg-gov-style-card">
                  <div className="sg-gov-style-card-header">
                    <span className="sg-gov-style-card-tag">{article.tag}</span>
                  </div>
                  <div className="sg-gov-style-card-media-frame">
                    <img src={article.imgUrl} alt={article.title} className="sg-gov-style-card-inline-img" />
                  </div>
                  <div className="sg-gov-style-card-body">
                    <h3 className="sg-gov-style-card-title">{article.title}</h3>
                    <p className="sg-gov-style-card-desc">{article.description}</p>
                  </div>
                  <div className="sg-gov-style-card-footer">
                    <span className="sg-gov-style-card-meta">{article.meta}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="sg-articles-center-action">
              <Link to="/" className="sg-articles-global-btn">View All Articles</Link>
            </div>
          </section>

          {/* ================= FOCUS AREAS GRID SECTOR ================= */}
          <section className="sg-ins-focus-section">
            <h2 className="sg-ins-sub-title text-center">Focus Areas</h2>
            <p className="sg-ins-section-desc text-center">Our work and research explore the areas shaping the future of healthcare.</p>
            <div className="sg-focus-areas-premium-grid">
              {focusAreas.map((area, index) => (
                <div key={index} className="sg-focus-tile-card">
                  <div className="sg-focus-icon-wrapper">
                    <span className="sg-focus-emoji-glyph">{area.icon}</span>
                  </div>
                  <h3 className="sg-focus-card-title">{area.title}</h3>
                </div>
              ))}
            </div>
          </section>

          {/* ================= PUBLICATIONS & REPORTS (GOVERNANCE STYLED GRID) ================= */}
          <section className="sg-ins-resources-section">
            <h2 className="sg-ins-sub-title">Publications & Reports</h2>
            <p className="sg-ins-section-desc">
              Access reports, programme publications, case studies, and research that demonstrate our commitment to evidence-based healthcare.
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
                    <Link to="/" className="sg-gov-style-card-action-link">View Publication →</Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ================= FIELD RECORD PICTURE GALLERY ================= */}
          <section className="sg-ins-gallery-section">
            <h2 className="sg-ins-sub-title">Resource Verification Gallery</h2>
            <div className="sg-ins-gallery-matrix">
              {galleryItems.map((img, index) => (
                <div key={index} className="sg-ins-gallery-frame">
                  <img src={img.url} alt={img.alt} className="sg-ins-gallery-element" />
                </div>
              ))}
            </div>
          </section>

          {/* ================= NEWSLETTER SUBSCRIPTION CONSOLE ================= */}
          <section className="sg-ins-newsletter-section">
            <div className="sg-newsletter-card-wrapper">
              <h2 className="sg-newsletter-title">Stay Connected</h2>
              <p className="sg-newsletter-copy">
                Receive the latest healthcare insights, programme updates, and thought leadership from FDHS.
              </p>
              <form className="sg-newsletter-form-row" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your professional email address" 
                  className="sg-newsletter-input-field"
                  required
                />
                <button type="submit" className="sg-newsletter-submit-btn">Subscribe</button>
              </form>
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