import React from 'react';
import '../Styles/Footer.css';

export default function SGFooter() {
  return (
    <footer className="sg-footer">
      <div className="sg-footer-container">
        
        {/* ================= TOP LEVEL: LOGO, SETTINGS, SOCIALS ================= */}
        <div className="sg-footer-top-row">
          <div className="sg-logo-area">
            <div className="sg-brand-mark">
              <div className="sg-mark-top-red"></div>
              <div className="sg-mark-bottom-black"></div>
            </div>
            <div className="sg-logo-text-group">
              <span className="sg-logo-main">SOCIETE</span>
              <span className="sg-logo-sub">GENERALE</span>
            </div>
          </div>

          <div className="sg-display-settings-btn">
            <span className="settings-icon">☀️</span>
            <span className="settings-text">Display settings</span>
          </div>

          <div className="sg-social-connect">
            <span className="connect-text">Stay connected</span>
            <div className="social-icons-track">
              <a href="#facebook" aria-label="Facebook" className="social-icon">👤</a>
              <a href="#linkedin" aria-label="LinkedIn" className="social-icon">💼</a>
              <a href="#instagram" aria-label="Instagram" className="social-icon">📷</a>
            </div>
          </div>
        </div>

        {/* ================= MIDDLE LEVEL: NAVIGATION LINKS ================= */}
        <div className="sg-footer-middle-links">
          <div className="links-column">
            <h3>Direct access</h3>
            <ul>
              <li><a href="#about">About us</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#careers">Careers</a></li>
            </ul>
          </div>
          <div className="links-column">
            <ul>
              <li><a href="#cookies" className="manage-cookies-link">Manage your cookie</a></li>
            </ul>
          </div>
        </div>

        {/* ================= LOWER LEVEL: POLICIES BAR ================= */}
        <div className="sg-footer-bottom-bar">
          <nav className="policies-nav">
            <a href="#contact-footer">Contact</a>
            <a href="#locations">Locations</a>
            <a href="#cookies-policy">Cookies policy</a>
            <a href="#credits">Credits</a>
            <a href="#sitemap">Sitemap</a>
            <a href="#conditions">General Conditions</a>
            <a href="#privacy">Privacy Policy</a>
            <a href="#accessibility">Accessibility: partially compliant (66%)</a>
          </nav>
        </div>

      </div>
    </footer>
  );
}