import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../Styles/Header.css';

export default function SGHeader() {
  const location = useLocation();

  // Read the incoming navigation state directly during the initial state initialization pass!
  // This eliminates the need for an effect entirely and avoids cascading renders.
  const [isMenuOpen, setIsMenuOpen] = useState(() => {
    return !!location.state?.openMenuAtPanel;
  });

  const [currentPanel, setCurrentPanel] = useState(() => {
    return location.state?.openMenuAtPanel || 'main';
  });

  // Safely clean up the window state profile asynchronously without blocking the render queue
  if (location.state?.openMenuAtPanel) {
    queueMicrotask(() => {
      window.history.replaceState({}, document.title);
    });
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (isMenuOpen) {
      setCurrentPanel('main'); 
    }
  };

  const navigateToPanel = (panelKey) => {
    setCurrentPanel(panelKey);
  };

  return (
    <>
      <header className="sg-header-nav">
        <div className="sg-header-container">
          
          {/* Corporate Branding Logo */}
          <Link to="/" className="sg-logo-area" onClick={() => setIsMenuOpen(false)} style={{ textDecoration: 'none' }}>
            <div className="sg-brand-mark">
              <div className="sg-mark-top-red"></div>
              <div className="sg-mark-bottom-black"></div>
            </div>
            <div className="sg-logo-text-group">
              <span className="sg-logo-main">SOCIETE</span>
              <span className="sg-logo-sub">GENERALE</span>
            </div>
          </Link>

          {/* Hamburger / Close Icon Control */}
          <button 
            className="sg-hamburger-trigger" 
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          >
            {isMenuOpen ? (
              <span className="close-x-icon">✕</span>
            ) : (
              <>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
              </>
            )}
          </button>
          
        </div>
      </header>

      {/* ================= FULL-SCREEN NAVIGATION INTERFACE ================= */}
      <div className={`sg-fullscreen-menu-overlay ${isMenuOpen ? 'is-visible' : ''}`}>
        <div className="menu-overlay-content">
          
          {/* Universal Back Button Link */}
          {currentPanel !== 'main' && (
            <button onClick={() => navigateToPanel('main')} className="submenu-back-trigger-btn">
              ‹ &nbsp; Back to " Main menu "
            </button>
          )}

          {/* ----- LEVEL 1: MAIN MENU GRID VIEW ----- */}
          {currentPanel === 'main' && (
            <nav className="overlay-nav-links fade-in-panel">
              <button onClick={() => navigateToPanel('about')} className="overlay-link-btn font-bold">
                About us <span className="link-arrow-carat">❯</span>
              </button>
              <button onClick={() => navigateToPanel('services')} className="overlay-link-btn font-bold">
                Our Services <span className="link-arrow-carat">❯</span>
              </button>
              <button onClick={() => navigateToPanel('philanthropy')} className="overlay-link-btn font-bold">
                Corporate philanthropy <span className="link-arrow-carat">❯</span>
              </button>
              <button onClick={() => navigateToPanel('careers')} className="overlay-link-btn font-bold">
                Careers <span className="link-arrow-carat">❯</span>
              </button>
              <a href="/SGLifePage" onClick={toggleMenu} className="overlay-link font-bold">
                Life at SG GSC INDIA
              </a>
              <a href="/SGContactPage" onClick={toggleMenu} className="overlay-link font-bold">
                Contact
              </a>
            </nav>
          )}

          {/* ----- LEVEL 2: ABOUT US NESTED LINKS ----- */}
          {currentPanel === 'about' && (
            <div className="fade-in-panel">
              <h2 className="submenu-section-headline">About us</h2>
              <nav className="submenu-items-deck">
                <Link to="/SGVisionPage" onClick={toggleMenu} className="submenu-item">Our Vision</Link>
                <a href="#people" onClick={toggleMenu} className="submenu-item">Our People</a>
                <a href="#management" onClick={toggleMenu} className="submenu-item">Our Management Team</a>
                <a href="#values" onClick={toggleMenu} className="submenu-item">Our Values</a>
                <a href="#board" onClick={toggleMenu} className="submenu-item">Board of Directors</a>
                <a href="#ethics" onClick={toggleMenu} className="submenu-item">Ethics & Governance</a>
                <a href="#sg-india" onClick={toggleMenu} className="submenu-item">Societe Generale in India</a>
                <a href="#sg-group" onClick={toggleMenu} className="submenu-item">Societe Generale Group</a>
                <a href="#awards" onClick={toggleMenu} className="submenu-item">Awards and recognition</a>
              </nav>
            </div>
          )}

          {/* ----- LEVEL 2: OUR SERVICES NESTED LINKS ----- */}
          {currentPanel === 'services' && (
            <div className="fade-in-panel">
              <h2 className="submenu-section-headline">Our Services</h2>
              <nav className="submenu-items-deck">
                <a href="#it" onClick={toggleMenu} className="submenu-item">Information Technology</a>
                <a href="#ims" onClick={toggleMenu} className="submenu-item">Infrastructure Management Services</a>
              </nav>
            </div>
          )}

          {/* ----- LEVEL 2: CORPORATE PHILANTHROPY NESTED LINKS ----- */}
          {currentPanel === 'philanthropy' && (
            <div className="fade-in-panel">
              <h2 className="submenu-section-headline">Corporate philanthropy</h2>
              <nav className="submenu-items-deck">
                <a href="#csr-mission" onClick={toggleMenu} className="submenu-item">Our CSR Mission</a>
                <a href="#csr-members" onClick={toggleMenu} className="submenu-item">CSR Committee Members</a>
                <a href="#csr-impact" onClick={toggleMenu} className="submenu-item">Our Impact</a>
                <a href="#citizenship" onClick={toggleMenu} className="submenu-item">Citizenship commitment</a>
                <a href="#csr-policy" onClick={toggleMenu} className="submenu-item">CSR Policy</a>
              </nav>
            </div>
          )}

          {/* ----- LEVEL 2: CAREERS NESTED LINKS ----- */}
          {currentPanel === 'careers' && (
            <div className="fade-in-panel">
              <h2 className="submenu-section-headline">Careers</h2>
              <nav className="submenu-items-deck">
                <a href="/SGCareersWhyPage" onClick={toggleMenu} className="submenu-item">Why Societe Generale Global Solution Centre</a>
              </nav>
            </div>
          )}
          
          <div className="overlay-search-action">
            <button className="overlay-search-btn" aria-label="Open Search">🔍</button>
          </div>

        </div>
      </div>
    </>
  );
}