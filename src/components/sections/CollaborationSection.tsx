import React, { useEffect, useRef, useState } from 'react';
import './collaboration-section.css';

interface CollaborationSectionProps {
  className?: string;
  visibleLogos?: number;
  animationSpeed?: number;
}

const CollaborationSection: React.FC<CollaborationSectionProps> = ({ 
  className = '',
  animationSpeed = 30 // Speed in seconds for one complete cycle
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Brand images for infinite scrolling
  const brand1Image = '/images/brand 1.png';
  const brand2Image = '/images/brand 2.png';

  // Scroll animation effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleCollaborate = () => {
    console.log('Collaborate with us clicked');
  };

  return (
    <section 
      ref={sectionRef}
      id="collaboration" 
      className={`collaboration-section ${className}`}
      aria-label="Collaboration with leading brands"
    >
      <div className="collaboration-container">
        {/* Header */}
        <div className={`collaboration-header ${isVisible ? 'animate-in' : ''}`}>
          <h2 className="collaboration-heading">Collaboration</h2>
        </div>

        {/* Infinite scrolling tracks */}
        <div 
          className={`collaboration-slides ${isVisible ? 'animate-in' : ''}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Top track - Brand 1 infinite scroll (forward direction) */}
          <div className="collaboration-infinite-track">
            <div 
              className={`collaboration-infinite-container forward ${isHovered ? 'paused' : ''}`}
              style={{
                '--animation-duration': `${animationSpeed}s`
              } as React.CSSProperties}
            >
              {/* Original content */}
              <img 
                src={brand1Image} 
                alt="Brand collaboration logos"
                className="collaboration-infinite-image"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `data:image/svg+xml,${encodeURIComponent(`
                    <svg width="1400" height="120" xmlns="http://www.w3.org/2000/svg">
                      <rect width="1400" height="120" fill="rgba(70,230,230,0.1)" rx="12"/>
                      <text x="700" y="65" text-anchor="middle" fill="rgba(255,255,255,0.6)" font-family="Inter, sans-serif" font-size="16">Brand Collaboration Strip 1</text>
                    </svg>
                  `)}`;
                }}
              />
              {/* Duplicate content for seamless loop */}
              <img 
                src={brand1Image} 
                alt="Brand collaboration logos"
                className="collaboration-infinite-image"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `data:image/svg+xml,${encodeURIComponent(`
                    <svg width="1400" height="120" xmlns="http://www.w3.org/2000/svg">
                      <rect width="1400" height="120" fill="rgba(70,230,230,0.1)" rx="12"/>
                      <text x="700" y="65" text-anchor="middle" fill="rgba(255,255,255,0.6)" font-family="Inter, sans-serif" font-size="16">Brand Collaboration Strip 1</text>
                    </svg>
                  `)}`;
                }}
              />
            </div>
          </div>

          {/* Bottom track - Brand 2 infinite scroll (reverse direction) */}
          <div className="collaboration-infinite-track">
            <div 
              className={`collaboration-infinite-container reverse ${isHovered ? 'paused' : ''}`}
              style={{
                '--animation-duration': `${animationSpeed}s`
              } as React.CSSProperties}
            >
              {/* Original content */}
              <img 
                src={brand2Image} 
                alt="Brand collaboration logos"
                className="collaboration-infinite-image"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `data:image/svg+xml,${encodeURIComponent(`
                    <svg width="1400" height="120" xmlns="http://www.w3.org/2000/svg">
                      <rect width="1400" height="120" fill="rgba(70,230,230,0.1)" rx="12"/>
                      <text x="700" y="65" text-anchor="middle" fill="rgba(255,255,255,0.6)" font-family="Inter, sans-serif" font-size="16">Brand Collaboration Strip 2</text>
                    </svg>
                  `)}`;
                }}
              />
              {/* Duplicate content for seamless loop */}
              <img 
                src={brand2Image} 
                alt="Brand collaboration logos"
                className="collaboration-infinite-image"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `data:image/svg+xml,${encodeURIComponent(`
                    <svg width="1400" height="120" xmlns="http://www.w3.org/2000/svg">
                      <rect width="1400" height="120" fill="rgba(70,230,230,0.1)" rx="12"/>
                      <text x="700" y="65" text-anchor="middle" fill="rgba(255,255,255,0.6)" font-family="Inter, sans-serif" font-size="16">Brand Collaboration Strip 2</text>
                    </svg>
                  `)}`;
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom section with description and button */}
        <div className={`collaboration-bottom ${isVisible ? 'animate-in' : ''}`}>
          <div className="collaboration-description">
            <p>
              We collaborate with leading brands around the world to share the SciCo mindset of curiosity, craft, and constructive action. Together we turn healthy obsession into everyday habits through innovative products, content, and experiences. Our partners help weave science into daily life so people make clearer choices, build smarter routines, and see better results. It is practical change at street level, ideas you can use today for a life that keeps getting better.
            </p>
          </div>
          
          <div className="collaboration-button-container">
            <button 
              className="collaborate-btn"
              onClick={handleCollaborate}
              aria-label="Collaborate with us"
            >
              Collaborate with us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollaborationSection;