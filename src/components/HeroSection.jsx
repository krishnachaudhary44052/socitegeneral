// import React from 'react';
// import '../Styles/HeroSection.css';

// export default function SGHero() {
//   return (
//     <div className="sg-hero-wrapper">
      
//       {/* Main Banner Body */}
//       <main className="sg-hero-canvas">
//         <div className="sg-hero-image-overlay-wrapper">
//           <img 
//             src="/Images/CPR.jpg" 
//             alt="Collaborative technical corporate business team meeting" 
//             className="sg-hero-bg-media" 
//           />
//         </div>

//         {/* Floating Dark Core Information Panel */}
//         <div className="sg-floating-info-card">
//           <h1 className="sg-hero-heading">
//             Strengthening Healthcare <br />
//             Systems for a <br />
//             Healthier India
//           </h1>
//           <div className="sg-title-accent-underline"></div>
//         </div>
//       </main>

//       {/* Description Block Centered Underneath */}
//       <section className="sg-description-footer-bar">
//         <p className="sg-desc-text">
//           FDHS is a Section 8 healthcare organization partnering with governments, institutions, and CSR leaders to improve healthcare access through innovation, education, and community-focused programmes.
//         </p>
//       </section>

//     </div>
//   );
// }
import React, { useEffect, useRef } from 'react';
import '../Styles/HeroSection.css';

export default function SGHero() {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      // Direct DOM manual override parameters required for background loops
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      
      videoRef.current.play().catch((error) => {
        console.warn("Autoplay programmatic launch was intercepted:", error);
      });
    }
  }, []);

  return (
    <div className="sg-hero-wrapper">
      
      {/* Main Banner Body */}
      <main className="sg-hero-canvas">
        <div className="sg-hero-image-overlay-wrapper">
          {/* Swapped to an ultra-compatible, standard web-safe streaming source */}
          <video 
            ref={videoRef}
            src="/Images/Vd.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="sg-hero-bg-media"
            aria-label="Healthcare loop background video"
          >
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Floating Dark Core Information Panel */}
        <div className="sg-floating-info-card">
          <h1 className="sg-hero-heading">
            Strengthening Healthcare <br />
            Systems for a <br />
            Healthier India
          </h1>
          <div className="sg-title-accent-underline"></div>
        </div>
      </main>

      {/* Description Block Centered Underneath */}
      <section className="sg-description-footer-bar">
        <p className="sg-desc-text">
          FDHS is a Section 8 healthcare organization partnering with governments, institutions, and CSR leaders to improve healthcare access through innovation, education, and community-focused programmes.
        </p>
      </section>

    </div>
  );
}