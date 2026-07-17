import React from 'react';
import { Link } from 'react-router-dom';
import './SgLeadershipPage.css';
import SGHeader from '../components/Header';
import SGFooter from '../components/Footer';

export default function SGLeadershipPage() {
  const leaders = [
    {
      name: "Vipin Chopra",
      role: "Founder Director",
      imgUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80",
      qualifications: [
        "MBA in Marketing",
        "25+ years of experience in building companies",
        "Headed projects for IOCL, HPCL, GMR, Dr. Pathlabs",
        "15+ years into healthcare & technology business"
      ]
    },
    {
      name: "Madhavan Ganeshan",
      role: "Director",
      imgUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80",
      qualifications: [
        "BITS Pilani & IIM Calcutta",
        "President Reliance Retail",
        "VP, CFO - Wipro, IT",
        "GM, Chairman's Office Tata Industries",
        "ICICI Project Finance"
      ]
    },
    {
      name: "Dr Rajen Ghadiok",
      role: "Director",
      imgUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&auto=format&fit=crop&q=80",
      qualifications: [
        "Clinical Practitioner and Healthcare Strategy",
        "Chief Medical Officer, Fortis Hospital",
        "Chairman, Cardiac Anesthesia, Sir Ganga Ram Hospital",
        "Senior Policy Advisor"
      ]
    },
    {
      name: "Sonia Kumar",
      role: "Director",
      imgUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80",
      qualifications: [
        "MBA in Project Management",
        "20+ experience in Project management in public sector",
        "Projects with HPCL, GMR, ABB, L&T DLF & more"
      ]
    }
  ];

  return (
    <div className="sg-lead-root">
      {/* Universal Navigation Header */}
      <SGHeader />

      {/* ================= PREMIUM HERO ACCENT SECTION ================= */}
      <div className="sg-lead-hero-banner">
        <div className="sg-lead-hero-overlay">
          <div className="sg-lead-hero-content">
            <nav className="sg-lead-breadcrumbs" aria-label="Breadcrumb">
              <span>FDHS</span>
              <span className="crumb-divider">/</span>
              <span>About us</span>
              <span className="crumb-divider">/</span>
              <span className="active-crumb">Leadership</span>
            </nav>
            <h1 className="sg-lead-title">LEADERSHIP</h1>
            <div className="sg-lead-red-bar"></div>
          </div>
        </div>
      </div>

      <main className="sg-lead-main-content">
        <div className="sg-lead-page-container">

          {/* ================= EDITORIAL LEAD COPY ================= */}
          <section className="sg-lead-intro-block">
            <h2 className="sg-lead-subtitle">Leadership That Drives Change</h2>
            <p className="sg-lead-copytext">
              Our leadership brings together expertise across healthcare, public health, education, technology, 
              and strategic partnerships—guiding every initiative with purpose, integrity, and a commitment to 
              measurable outcomes.
            </p>
          </section>

          {/* ================= CIRCULAR PROFILES MATRIX GRID ================= */}
          <section className="sg-lead-profiles-section">
            <div className="sg-lead-profiles-grid">
              {leaders.map((leader, index) => (
                <div key={index} className="sg-leader-profile-card">
                  
                  {/* Circular Image Container Framed in White */}
                  <div className="sg-leader-image-frame">
                    <img src={leader.imgUrl} alt={leader.name} className="sg-leader-photo" />
                  </div>

                  {/* Centered Profile Text Identity Header */}
                  <div className="sg-leader-identity">
                    <h3 className="sg-leader-name">{leader.name}</h3>
                    <p className="sg-leader-role">{leader.role}</p>
                  </div>

                  {/* Qualifications Dot-Point List Block */}
                  <ul className="sg-leader-qualifications-list">
                    {leader.qualifications.map((item, qIndex) => (
                      <li key={qIndex}>{item}</li>
                    ))}
                  </ul>

                </div>
              ))}
            </div>
          </section>

          {/* ================= CONTINUE BROWSING SEGMENT ================= */}
          <section className="sg-continue-browsing-section">
            <h3 className="continue-browsing-headline">Continue browsing</h3>
            <div className="browsing-cards-grid">
              
              <Link to="/SgVisionPage" className="browsing-nav-card card-left">
                <span className="nav-card-arrow arrow-left">←</span>
                <span className="nav-card-label">Our Purpose</span>
              </Link>

              <Link to="/SGLifePage" className="browsing-nav-card card-right">
                <span className="nav-card-label">Life at SG GSC INDIA</span>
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