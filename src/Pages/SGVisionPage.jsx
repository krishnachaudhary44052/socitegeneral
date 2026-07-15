import React from 'react';
import { Link } from 'react-router-dom';
import './SgVisionPage.css';
import SGHeader from '../components/Header';
import SGFooter from '../components/Footer';

export default function SGVisionPage() {
  return (
    <div className="sg-vision-root">
      {/* Reusable Core Header Component */}
      <SGHeader />

      <main className="sg-vision-main-content">
        <div className="sg-vision-container">
          
          {/* ================= BREADCRUMBS TRACK ================= */}
          <nav className="sg-vision-breadcrumbs" aria-label="Breadcrumb">
            <span>Societe Generale Global Solution Centre</span>
            <span className="crumb-separator">/</span>
            <span>About us</span>
            <span className="crumb-separator">/</span>
            <span className="active-crumb">Our Vision</span>
          </nav>

          {/* ================= MAIN TITLE HEADLINE ================= */}
          <h1 className="sg-vision-title">OUR VISION</h1>
          <div className="sg-vision-red-underline"></div>

          {/* ================= EXPLANATORY ARTICLES REGION ================= */}
          <article className="sg-vision-article-text">
            <p>
              Societe Generale Global Solution Centre (SG GSC), India, along with the Group's other service centres 
              in Morocco, Poland and Africa, aims to become the preferred operations and technology solutions 
              offshore partner driving operational efficiency for the Societe Generale Group.
            </p>
            <p>
              As a continuation of evolution, SG GSC aims to move up the value chain and
            </p>

            {/* Dash-styled targeted metrics deck */}
            <ul className="sg-vision-dash-list">
              <li>Diversify into new business areas with strong client focus</li>
              <li>Industrialise service offerings by building factories of IT and process</li>
              <li>Enhance accountability and ownership of services</li>
              <li>Increase efficiency and maintain costs at an optimal level</li>
            </ul>
          </article>

          {/* ================= CONTINUE BROWSING SEGMENT ================= */}
          <section className="sg-continue-browsing-section">
            <h3 className="continue-browsing-headline">Continue browsing</h3>
            
            <div className="browsing-cards-grid">
              
              {/* UPDATED: Navigates to home/root and sends a instruction state to open the about menu panel automatically */}
              <Link 
                to="/" 
                state={{ openMenuAtPanel: 'about' }} 
                className="browsing-nav-card card-left"
              >
                <span className="nav-card-arrow arrow-left">←</span>
                <span className="nav-card-label">About us</span>
              </Link>

              {/* Right Action Card: Our People */}
              <a href="#our-people" className="browsing-nav-card card-right">
                <span className="nav-card-label">Our People</span>
                <span className="nav-card-arrow arrow-right">→</span>
              </a>

            </div>
          </section>

        </div>
      </main>

      {/* Reusable Core Footer Component */}
      <SGFooter />
    </div>
  );
}