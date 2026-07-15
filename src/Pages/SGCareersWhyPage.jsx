import React from 'react';
import { Link } from 'react-router-dom';
import './SgCareersWhyPage.css';
import SGHeader from '../components/Header';
import SGFooter from '../components/Footer';

export default function SGCareersWhyPage() {
  return (
    <div className="sg-why-root">
      {/* Universal Navigation Header */}
      <SGHeader />

      <main className="sg-why-main-content">
        <div className="sg-why-page-container">
          
          {/* ================= BREADCRUMBS ================= */}
          <nav className="sg-why-breadcrumbs" aria-label="Breadcrumb">
            <span>Societe Generale Global Solution Centre</span>
            <span className="crumb-separator">/</span>
            <span>Careers</span>
            <span className="crumb-separator">/</span>
            <span className="active-crumb">Why Societe Generale Global Solution Centre</span>
          </nav>

          {/* ================= HERO ARTICLE HEADER ================= */}
          <h1 className="sg-why-title">WHY SOCIETE GENERALE GLOBAL SOLUTION CENTRE</h1>
          <div className="sg-why-red-bar"></div>

          {/* ================= CORE EDITORIAL PROSE ================= */}
          <article className="sg-why-article-body">
            <p>
              Societe Generale Global Solution Centre is associated with a 161-year-old legacy and fortitude that 
              comes from having endured tough times and emerging unscathed. What sets us apart is the clarity 
              with which we define the roles and responsibilities, as well as the career progression of the 
              individuals who join us. We hire the best minds in the industry and provide them with opportunities 
              to discover their true potential and touch new heights in their career.
            </p>
            <p>
              We recognise exceptional performance, showcase the success of top performing teams, and reinforce 
              a culture of nurturing future leaders of the company. We provide unique options to our employees 
              including cross-functional careers, and co-location for peer-to-peer learning. We understand the 
              value of productive collaboration among employees, which is in line with our 'one team' ideology. 
              Our employees are also given the option to explore global assignments with Societe Generale entities 
              worldwide, enhancing their global knowledge.
            </p>

            {/* High-Contrast Left Accent Blockquote */}
            <blockquote className="sg-why-culture-quote">
              “We are characterised by a fair and open evaluation system, which welcomes 
              two-way feedback. Our healthy and vibrant business culture focuses on the 
              wellness of our employees.”
            </blockquote>

            <p>
              We are committed to creating a diverse environment and are proud to be an equal opportunity 
              employer. All qualified applicants receive consideration for employment without regard to race, color, 
              religion, gender, gender identity or expression, sexual orientation, national origin, genetics, disability, 
              age, or veteran status.
            </p>
          </article>

          {/* ================= ACTION CONVERT TRIGGER ================= */}
          <section className="sg-why-action-row">
            <a 
              href="https://careers.societegenerale.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="sg-apply-badge-btn"
            >
              Apply now for open positions <span className="sg-badge-link-icon">🔗</span>
            </a>
          </section>

          {/* ================= CONTINUE BROWSING MODULE ================= */}
          <section className="sg-continue-browsing-section">
            <h3 className="continue-browsing-headline">Continue browsing</h3>
            <div className="browsing-cards-grid">
              
              {/* Left Action Box: Back to Careers Root Overlay Panel */}
              <Link to="/" state={{ openMenuAtPanel: 'careers' }} className="browsing-nav-card card-left">
                <span className="nav-card-arrow arrow-left">←</span>
                <span className="nav-card-label">Careers</span>
              </Link>

              {/* Right Action Box: Push Forward to Life At SG Page Path */}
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