import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './SgProgrammesPage.css';
import SGHeader from '../components/Header';
import SGFooter from '../components/Footer';

export default function SGProgrammesPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Primary Healthcare",
    "Preventive Healthcare",
    "Digital Health",
    "Mobile Healthcare",
    "Women's Health",
    "Elder Care",
    "Capacity Building"
  ];

  // Project data mapped to categories for the dynamic portfolio engine
  const portfolioItems = [
    { id: 1, title: "Smart ICU", desc: "Technology-enabled critical care infrastructure.", category: "Digital Health", img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=500" },
    { id: 2, title: "Clinical Edge Hub", desc: "Clinical simulation and skills development.", category: "Capacity Building", img: "https://images.unsplash.com/photo-1581056704415-a44e4f9da090?w=500" },
    { id: 3, title: "MedUMASS", desc: "Digital medical education ecosystem.", category: "Capacity Building", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500" },
    { id: 4, title: "Doctor Sahib", desc: "Connected digital healthcare solutions.", category: "Digital Health", img: "https://images.unsplash.com/photo-1605684954278-9f17a26ce30b?w=500" },
    { id: 5, title: "Biome+", desc: "Preventive health and wellness.", category: "Preventive Healthcare", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500" },
    { id: 6, title: "One Life Circle", desc: "Community-based healthy ageing initiatives.", category: "Elder Care", img: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=500" }
  ];

  const impactMetrics = [
    { label: "Communities Reached", val: "500+", icon: "🌍" },
    { label: "Healthcare Beneficiaries", val: "1.2M+", icon: "👥" },
    { label: "Healthcare Professionals Trained", val: "25K+", icon: "🎓" },
    { label: "Strategic Partnerships", val: "80+", icon: "🤝" },
    { label: "States Covered", val: "18+", icon: "🗺️" },
    { label: "Programmes Implemented", val: "45+", icon: "📋" }
  ];

  const galleryItems = [
    { url: "https://images.unsplash.com/photo-1584515901367-f1c21b499332?w=600", alt: "Medical field deployment" },
    { url: "https://images.unsplash.com/photo-1582750433449-649350146c42?w=600", alt: "Simulation training lab" },
    { url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600", alt: "Rural clinical delivery" }
  ];

  const filteredPortfolio = activeCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div className="sg-prog-root">
      <SGHeader />

      {/* ================= HERO BACKDROP SECTION ================= */}
      <div className="sg-prog-hero-banner">
        <div className="sg-prog-hero-overlay">
          <div className="sg-prog-hero-content">
            <nav className="sg-prog-breadcrumbs" aria-label="Breadcrumb">
              <span>FDHS</span>
              <span className="crumb-divider">/</span>
              <span className="active-crumb">Programmes</span>
            </nav>
            <h1 className="sg-prog-title">HEALTHCARE PROGRAMMES CREATING MEASURABLE IMPACT</h1>
            <div className="sg-prog-red-bar"></div>
            <p className="sg-prog-hero-copy">
              FDHS develops and implements healthcare programmes that strengthen public health systems, expand healthcare access, advance medical education, and improve community well-being through innovation and strategic partnerships.
            </p>
            <a href="#featured-anchor" className="sg-prog-hero-cta">Explore Our Programmes</a>
          </div>
        </div>
      </div>

      <main className="sg-prog-main-content" id="featured-anchor">
        <div className="sg-prog-page-container">

          {/* ================= CATEGORIES FILTER TAB ROW ================= */}
          <section className="sg-prog-filter-section">
            <h2 className="sg-prog-sub-title">Our Areas of Work</h2>
            <p className="sg-prog-section-desc">
              From primary healthcare to medical education, our programmes are designed to address diverse healthcare needs through practical, scalable, and technology-enabled solutions.
            </p>
            <div className="sg-prog-filter-pills-deck">
              {categories.map((cat, i) => (
                <button 
                  key={i} 
                  className={`sg-filter-pill-btn ${activeCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </section>

          {/* ================= FEATURED PROGRAMMES MATRIX ================= */}
          <section className="sg-prog-flagship-section">
            <h2 className="sg-prog-sub-title">Flagship Initiatives</h2>
            <div className="sg-flagship-vertical-deck">
              
              {/* Card 1 */}
              <div className="sg-flagship-row-card">
                <div className="sg-flagship-visual-box img-rath"></div>
                <div className="sg-flagship-info-box">
                  <h3 className="sg-flagship-card-title">Smart Sanjeevani Rath</h3>
                  <h4 className="sg-flagship-card-accent-tag">Healthcare that moves. No one is left behind.</h4>
                  <p className="sg-flagship-card-bodytext">Delivering primary healthcare, diagnostics, emergency response, and preventive care directly to underserved communities.</p>
                  <Link to="/" className="sg-flagship-link-action">Learn More →</Link>
                </div>
              </div>

              {/* Card 2 */}
              <div className="sg-flagship-row-card">
                <div className="sg-flagship-visual-box img-excel"></div>
                <div className="sg-flagship-info-box">
                  <h3 className="sg-flagship-card-title">MedExcel Hub</h3>
                  <h4 className="sg-flagship-card-accent-tag">Preparing the next generation of healthcare professionals.</h4>
                  <p className="sg-flagship-card-bodytext">Simulation-based medical education and clinical skills development for institutions and healthcare professionals.</p>
                  <Link to="/" className="sg-flagship-link-action">Learn More →</Link>
                </div>
              </div>

              {/* Card 3 */}
              <div className="sg-flagship-row-card">
                <div className="sg-flagship-visual-box img-bliss"></div>
                <div className="sg-flagship-info-box">
                  <h3 className="sg-flagship-card-title">TuHiTu Bliss</h3>
                  <h4 className="sg-flagship-card-accent-tag">Redefining healthy ageing through integrated care.</h4>
                  <p className="sg-flagship-card-bodytext">Supporting independent living through assisted care, rehabilitation, wellness, and preventive healthcare.</p>
                  <Link to="/" className="sg-flagship-link-action">Learn More →</Link>
                </div>
              </div>

            </div>
          </section>

          {/* ================= DYNAMIC PROGRAMME PORTFOLIO GRID ================= */}
          <section className="sg-prog-portfolio-section">
            <h2 className="sg-prog-sub-title">More Initiatives. Greater Impact.</h2>
            <div className="sg-portfolio-grid-track">
              {filteredPortfolio.map((item) => (
                <div key={item.id} className="sg-portfolio-grid-card">
                  <div className="sg-portfolio-card-media">
                    <img src={item.img} alt={item.title} />
                  </div>
                  <div className="sg-portfolio-card-content">
                    <h3 className="sg-portfolio-card-headline">{item.title}</h3>
                    <p className="sg-portfolio-card-snippet">{item.desc}</p>
                    <Link to="/" className="sg-portfolio-card-action">Learn More</Link>
                  </div>
                </div>
              ))}
              {filteredPortfolio.length === 0 && (
                <div className="sg-portfolio-empty-state">No matching initiatives found under this category filter.</div>
              )}
            </div>
          </section>

          {/* ================= IMPACT SNAPSHOT BLOCK ================= */}
          <section className="sg-prog-impact-section">
            <h2 className="sg-prog-sub-title text-center">Impact at a Glance</h2>
            <p className="sg-prog-section-desc text-center">Every programme is designed to create measurable outcomes for communities, healthcare institutions, and partners.</p>
            <div className="sg-impact-metrics-matrix">
              {impactMetrics.map((metric, idx) => (
                <div key={idx} className="sg-impact-metric-card">
                  <div className="sg-impact-icon-circle">{metric.icon}</div>
                  <span className="sg-impact-value-label">{metric.val}</span>
                  <span className="sg-impact-name-tag">{metric.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ================= FINAL EVIDENCE PICTURE GALLERY ================= */}
          <section className="sg-prog-gallery-section">
            <h2 className="sg-prog-sub-title">Field Operations Gallery</h2>
            <div className="sg-prog-gallery-matrix">
              {galleryItems.map((img, index) => (
                <div key={index} className="sg-prog-gallery-frame">
                  <img src={img.url} alt={img.alt} className="sg-prog-gallery-element" />
                </div>
              ))}
            </div>
          </section>

          {/* ================= CONTINUE BROWSING MODULE ================= */}
          <section className="sg-continue-browsing-section">
            <h3 className="continue-browsing-headline">Continue browsing</h3>
            <div className="browsing-cards-grid">
              <Link to="/SgVisionPage" className="browsing-nav-card card-left">
                <span className="nav-card-arrow arrow-left">←</span>
                <span className="nav-card-label">Our Purpose</span>
              </Link>
              <Link to="/SGLeadershipPage" className="browsing-nav-card card-right">
                <span className="nav-card-label">Leadership</span>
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