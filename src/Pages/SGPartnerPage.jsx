import React from 'react';
import { Link } from 'react-router-dom';
import './SgPartnerPage.css';
import SGHeader from '../components/Header';
import SGFooter from '../components/Footer';

export default function SGPartnerPage() {
  // Uses the precise Governance-styled image layout format
  const partnershipModels = [
    {
      title: "Government Partnerships",
      tag: "PUBLIC INFRASTRUCTURE",
      imgUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=80",
      description: "Supporting public health priorities through scalable healthcare programmes, technical advisory alignments, and long-term deployment implementation support.",
      meta: "National & State Portfolios"
    },
    {
      title: "CSR & ESG Partnerships",
      tag: "CORPORATE IMPACT",
      imgUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80",
      description: "Designing and delivering end-to-end healthcare initiatives strictly aligned with corporate sustainability goals, governance tracking, and measurable social impact.",
      meta: "Compliance Monitored Frameworks"
    },
    {
      title: "Healthcare Institutions",
      tag: "CLINICAL ENGAGEMENT",
      imgUrl: "https://images.unsplash.com/photo-1581056704415-a44e4f9da090?w=600&auto=format&fit=crop&q=80",
      description: "Collaborating seamlessly on advanced medical education ecosystems, digital health tracking, academic research whitepapers, and hospital capacity building.",
      meta: "Institutional Advisory"
    },
    {
      title: "Development & Philanthropic Partners",
      tag: "SUSTAINABLE OUTREACH",
      imgUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80",
      description: "Working together globally to improve cross-border healthcare access and strengthen baseline community health metrics through highly independent programmes.",
      meta: "Grant & Foundation Ecosystems"
    }
  ];

  const valueProps = [
    { title: "Healthcare Expertise", desc: "Multi-disciplinary programmes addressing real healthcare challenges.", icon: "🩺" },
    { title: "Implementation Capability", desc: "From rigorous master planning to execution and deep impact measurement.", icon: "⚙️" },
    { title: "Strategic Partnerships", desc: "Collaborating natively across government channels, healthcare, academia, and industry.", icon: "🤝" },
    { title: "Measurable Impact", desc: "Every single initiative is co-designed with clear outcomes, data reporting, and corporate accountability.", icon: "📊" }
  ];

  const journeySteps = [
    { phase: "01", name: "Understand", detail: "Listening comprehensively to your priorities, compliance scopes, and healthcare objectives." },
    { phase: "02", name: "Design", detail: "Co-creating hyper-localized programmes perfectly aligned with community needs and corporate strategic goals." },
    { phase: "03", name: "Implement", detail: "Delivering field solutions through precision operational teams, tracking engines, and trusted regional networks." },
    { phase: "04", name: "Measure", detail: "Continuous real-time outcome monitoring, field verification audits, and transparent reporting." }
  ];

  const csrFocusAreas = [
    { title: "Primary Healthcare", icon: "🏥" },
    { title: "Preventive Healthcare", icon: "🌱" },
    { title: "Digital Health", icon: "💻" },
    { title: "Medical Education", icon: "🎓" },
    { title: "Women's Health", icon: "👩" },
    { title: "Elder Care", icon: "⏳" },
    { title: "Community Health", icon: "👥" },
    { title: "Capacity Building", icon: "💡" }
  ];

  const galleryItems = [
    { url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600", alt: "Corporate CSR advisory committee meeting" },
    { url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600", alt: "Public health strategic deployment room" },
    { url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600", alt: "Field operations execution briefing" }
  ];

  return (
    <div className="sg-ptnr-root">
      <SGHeader />

      {/* ================= HERO BACKDROP SECTION ================= */}
      <div className="sg-ptnr-hero-banner">
        <div className="sg-ptnr-hero-overlay">
          <div className="sg-ptnr-hero-content">
            <nav className="sg-ptnr-breadcrumbs" aria-label="Breadcrumb">
              <span>FDHS</span>
              <span className="crumb-divider">/</span>
              <span className="active-crumb">Partner With Us</span>
            </nav>
            <span className="sg-ptnr-eyebrow">Partner With Us</span>
            <h1 className="sg-ptnr-title">BUILDING BETTER HEALTHCARE. TOGETHER.</h1>
            <div className="sg-ptnr-red-bar"></div>
            <p className="sg-ptnr-hero-copy">
              FDHS partners with governments, healthcare institutions, corporate CSR programmes, and development organizations to design and implement healthcare initiatives that create measurable, sustainable impact.
            </p>
            <a href="#connect-anchor" className="sg-ptnr-hero-cta">Start a Conversation</a>
          </div>
        </div>
      </div>

      <main className="sg-ptnr-main-content">
        <div className="sg-ptnr-page-container">

          {/* ================= PARTNERSHIP MODELS (GOVERNANCE STYLED CARD GRID) ================= */}
          <section className="sg-ptnr-models-section">
            <h2 className="sg-ptnr-sub-title">How We Collaborate</h2>
            <p className="sg-ptnr-section-desc">
              Every partnership is built around a shared objective—to strengthen healthcare systems and improve health outcomes.
            </p>
            <div className="sg-models-gov-grid">
              {partnershipModels.map((model, index) => (
                <div key={index} className="sg-gov-style-card">
                  <div className="sg-gov-style-card-header">
                    <span className="sg-gov-style-card-tag">{model.tag}</span>
                  </div>
                  <div className="sg-gov-style-card-media-frame">
                    <img src={model.imgUrl} alt={model.title} className="sg-gov-style-card-inline-img" />
                  </div>
                  <div className="sg-gov-style-card-body">
                    <h3 className="sg-gov-style-card-title">{model.title}</h3>
                    <p className="sg-gov-style-card-desc">{model.description}</p>
                  </div>
                  <div className="sg-gov-style-card-footer">
                    <span className="sg-gov-style-card-meta">{model.meta}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="sg-models-center-action">
              <Link to="/" className="sg-models-global-btn">Explore Our Programmes</Link>
            </div>
          </section>

          {/* ================= WHY FDHS (CORE VALUE CARD DECK) ================= */}
          <section className="sg-ptnr-why-section">
            <h2 className="sg-ptnr-sub-title text-center">Why Organizations Partner with FDHS</h2>
            <div className="sg-why-props-grid">
              {valueProps.map((prop, i) => (
                <div key={i} className="sg-why-prop-card">
                  <div className="sg-why-icon-bubble">{prop.icon}</div>
                  <h3 className="sg-why-card-headline">{prop.title}</h3>
                  <p className="sg-why-card-bodytext">{prop.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ================= HOW WE WORK (PREMIUM JOURNEY TIMELINE) ================= */}
          <section className="sg-ptnr-journey-section">
            <h2 className="sg-ptnr-sub-title text-center">A Simple Partnership Journey</h2>
            <div className="sg-journey-timeline-track">
              {journeySteps.map((step, idx) => (
                <div key={idx} className="sg-journey-node">
                  <div className="sg-node-header">
                    <span className="sg-node-number">{step.phase}</span>
                    <h3 className="sg-node-title">{step.name}</h3>
                  </div>
                  <p className="sg-node-details">{step.detail}</p>
                  {idx < journeySteps.length - 1 && <span className="sg-timeline-connector-arrow">↓</span>}
                </div>
              ))}
            </div>
            <p className="sg-journey-baseline-statement">
              Every partnership is built on collaboration, transparency, and long-term value.
            </p>
          </section>

          {/* ================= CSR ALIGNMENT (PREMIUM MATTE TILES DECK) ================= */}
          <section className="sg-ptnr-csr-section">
            <h2 className="sg-ptnr-sub-title text-center">Supporting National Healthcare Priorities</h2>
            <p className="sg-ptnr-section-desc text-center">
              Our programmes are designed to align with CSR objectives, ESG commitments, and public health priorities while delivering measurable outcomes for communities.
            </p>
            <div className="sg-csr-focus-tiles-matrix">
              {csrFocusAreas.map((area, index) => (
                <div key={index} className="sg-csr-tile-card">
                  <div className="sg-csr-icon-wrapper">
                    <span className="sg-csr-emoji-glyph">{area.icon}</span>
                  </div>
                  <h3 className="sg-csr-card-title">{area.title}</h3>
                </div>
              ))}
            </div>
          </section>

          {/* ================= RESOURCE VERIFICATION PICTURE GALLERY ================= */}
          <section className="sg-ptnr-gallery-section">
            <h2 className="sg-ptnr-sub-title">Institutional Partnership Gallery</h2>
            <div className="sg-ptnr-gallery-matrix">
              {galleryItems.map((img, index) => (
                <div key={index} className="sg-ptnr-gallery-frame">
                  <img src={img.url} alt={img.alt} className="sg-ptnr-gallery-element" />
                </div>
              ))}
            </div>
          </section>

          {/* ================= CONTACT / BOOK MEETING SECTION ================= */}
          <section className="sg-ptnr-connect-section" id="connect-anchor">
            <div className="sg-connect-card-wrapper">
              <h2 className="sg-connect-title">Let's Explore What's Possible</h2>
              <p className="sg-connect-copy">
                Whether you're planning a CSR initiative, strengthening public healthcare, or looking for an experienced implementation partner, we'd be pleased to start the conversation.
              </p>
              <div className="sg-connect-action-row">
                <button className="sg-connect-primary-btn" onClick={() => window.open('https://calendly.com', '_blank')}>
                  Schedule a Meeting
                </button>
                <Link to="/" className="sg-connect-secondary-btn">
                  Contact Our Team
                </Link>
              </div>
            </div>
          </section>

        </div>
      </main>

      <SGFooter />
    </div>
  );
}