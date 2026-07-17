// import React from 'react';
// import { Link } from 'react-router-dom';
// import './SgVisionPage.css';
// import SGHeader from '../components/Header';
// import SGFooter from '../components/Footer';

// export default function SGVisionPage() {
//   return (
//     <div className="sg-vision-root">
//       {/* Reusable Core Header Component */}
//       <SGHeader />

//       <main className="sg-vision-main-content">
//         <div className="sg-vision-container">
          
//           {/* ================= BREADCRUMBS TRACK ================= */}
//           <nav className="sg-vision-breadcrumbs" aria-label="Breadcrumb">
//             <span>Societe Generale Global Solution Centre</span>
//             <span className="crumb-separator">/</span>
//             <span>About us</span>
//             <span className="crumb-separator">/</span>
//             <span className="active-crumb">Our Vision</span>
//           </nav>

//           {/* ================= MAIN TITLE HEADLINE ================= */}
//           <h1 className="sg-vision-title">OUR VISION</h1>
//           <div className="sg-vision-red-underline"></div>

//           {/* ================= EXPLANATORY ARTICLES REGION ================= */}
//           <article className="sg-vision-article-text">
//             <p>
//               A future where quality healthcare is accessible to every community through collaboration and innovation.
//             </p>
//             <p>
//               As a continuation of evolution, SG GSC aims to move up the value chain and
//             </p>

//             {/* Dash-styled targeted metrics deck */}
//             <ul className="sg-vision-dash-list">
//               <li>Diversify into new business areas with strong client focus</li>
//               <li>Industrialise service offerings by building factories of IT and process</li>
//               <li>Enhance accountability and ownership of services</li>
//               <li>Increase efficiency and maintain costs at an optimal level</li>
//             </ul>
//           </article>

//           {/* ================= CONTINUE BROWSING SEGMENT ================= */}
//           <section className="sg-continue-browsing-section">
//             <h3 className="continue-browsing-headline">Continue browsing</h3>
            
//             <div className="browsing-cards-grid">
              
//               {/* UPDATED: Navigates to home/root and sends a instruction state to open the about menu panel automatically */}
//               <Link 
//                 to="/" 
//                 state={{ openMenuAtPanel: 'about' }} 
//                 className="browsing-nav-card card-left"
//               >
//                 <span className="nav-card-arrow arrow-left">←</span>
//                 <span className="nav-card-label">About us</span>
//               </Link>

//               {/* Right Action Card: Our People */}
//               <a href="#our-people" className="browsing-nav-card card-right">
//                 <span className="nav-card-label">Our People</span>
//                 <span className="nav-card-arrow arrow-right">→</span>
//               </a>

//             </div>
//           </section>

//         </div>
//       </main>

//       {/* Reusable Core Footer Component */}
//       <SGFooter />
//     </div>
//   );
// }
import React from 'react';
import { Link } from 'react-router-dom';
import './SgVisionPage.css';
import SGHeader from '../components/Header';
import SGFooter from '../components/Footer';

export default function SGVisionPage() {
  const values = [
    { title: "Collaboration", icon: "🤝" },
    { title: "Innovation", icon: "💡" },
    { title: "Integrity", icon: "🛡️" },
    { title: "Impact", icon: "📊" },
    { title: "Excellence", icon: "🎯" }
  ];

  return (
    <div className="sg-vision-root">
      {/* Reusable Core Header Component */}
      <SGHeader />

      {/* ================= PREMIUM HERO ACCENT SECTION ================= */}
      <div className="sg-vision-hero-banner">
        <div className="sg-vision-hero-overlay">
          <div className="sg-vision-hero-content">
            {/* Breadcrumbs inside the Hero container for context */}
            <nav className="sg-vision-breadcrumbs" aria-label="Breadcrumb">
              <span>FDHS</span>
              <span className="crumb-divider">/</span>
              <span>About us</span>
              <span className="crumb-divider">/</span>
              <span className="active-crumb">Our Purpose</span>
            </nav>
            <h1 className="sg-vision-title">OUR PURPOSE</h1>
            <div className="sg-vision-red-underline"></div>
          </div>
        </div>
      </div>

      <main className="sg-vision-main-content">
        <div className="sg-vision-container">

          {/* ================= MISSION & VISION LAYOUT BLOCKS ================= */}
          <div className="sg-purpose-blocks-deck">
            <section className="sg-purpose-card-segment">
              <h2 className="sg-purpose-segment-title">Mission</h2>
              <p className="sg-purpose-segment-body">
                Delivering innovative healthcare programmes that improve access, strengthen systems, and create measurable impact.
              </p>
            </section>

            <section className="sg-purpose-card-segment">
              <h2 className="sg-purpose-segment-title">Vision</h2>
              <p className="sg-purpose-segment-body">
                A future where quality healthcare is accessible to every community through collaboration and innovation.
              </p>
            </section>
          </div>

          {/* ================= FIVE PREMIUM ICON VALUES CARDS ================= */}
          <section className="sg-values-display-section">
            <h2 className="sg-purpose-segment-title text-center">Our Values</h2>
            <div className="sg-values-premium-grid">
              {values.map((value, index) => (
                <div key={index} className="sg-value-icon-card">
                  <div className="sg-value-icon-wrapper">
                    <span className="sg-value-emoji-glyph">{value.icon}</span>
                  </div>
                  <h3 className="sg-value-card-title">{value.title}</h3>
                </div>
              ))}
            </div>
          </section>

          {/* ================= CONTINUE BROWSING SEGMENT ================= */}
          <section className="sg-continue-browsing-section">
            <h3 className="continue-browsing-headline">Continue browsing</h3>
            
            <div className="browsing-cards-grid">
              
              {/* Left Navigation Link */}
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