import React, { useState, useEffect } from "react";
import "./brand-scroller.css";

type Props = {
  className?: string;
  images?: string[];           // defaults to the two long horizontal strips
  animationSpeed?: number;     // pixels per second for continuous scrolling
  visibleLogos?: number;       // number of logos visible at once (default 8)
};

const BrandScroller: React.FC<Props> = ({
  className = "",
  images = ["/images/brand 1.png", "/images/brand 2.png"],
  animationSpeed = 50,         // pixels per second
  visibleLogos = 8,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [logoScale, setLogoScale] = useState(1);

  // Calculate scale factor based on visible logos and viewport
  const calculateScaleFactor = (visibleLogos: number): number => {
    // Base scale calculation: adjust from original 3-logo display to desired count
    // Original scale was 2.2 for ~7 logos, we need to scale for 8 logos
    const baseScale = 2.2;
    const originalVisibleLogos = 7;
    const scaleFactor = (originalVisibleLogos / visibleLogos) * baseScale;
    
    // Apply responsive adjustments based on viewport width
    const viewportWidth = window.innerWidth;
    let responsiveMultiplier = 1;
    
    if (viewportWidth < 768) {
      // Mobile: slightly larger scale for better visibility
      responsiveMultiplier = 1.1;
    } else if (viewportWidth < 1024) {
      // Tablet: standard scale
      responsiveMultiplier = 1.0;
    } else {
      // Desktop: slightly smaller scale to fit more logos
      responsiveMultiplier = 0.95;
    }
    
    return Math.max(0.5, Math.min(3.0, scaleFactor * responsiveMultiplier));
  };

  // Calculate animation duration based on speed (pixels per second)
  const calculateAnimationDuration = (speed: number): number => {
    // Assume each logo strip is approximately 2000px wide
    const stripWidth = 2000;
    return stripWidth / speed; // seconds for one complete cycle
  };

  // Update scale factor when visibleLogos or viewport changes
  useEffect(() => {
    const updateScale = () => {
      setLogoScale(calculateScaleFactor(visibleLogos));
    };

    // Initial calculation
    updateScale();

    // Recalculate on resize
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [visibleLogos]);

  const Lane = ({ reverse = false, stripIndex = 0 }) => {
    const animationDuration = calculateAnimationDuration(animationSpeed);
    
    return (
      <div
        className={`bs-lane bs-continuous ${reverse ? "bs-reverse" : ""}`}
        style={
          {
            "--bs-animation-duration": `${animationDuration}s`,
            "--bs-logo-scale": logoScale,
            "--bs-animation-play-state": isHovered ? "paused" : "running",
          } as React.CSSProperties
        }
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="bs-continuous-container">
          {/* First copy of the strip */}
          <div className="bs-continuous-item">
            <img 
              className="bs-logo-strip" 
              src={images[stripIndex]} 
              alt={`Brand logos ${stripIndex + 1}`}
              style={{ 
                transform: `scale(${logoScale})`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = `scale(${logoScale * 1.02}) translateY(-1px)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = `scale(${logoScale})`;
              }}
            />
          </div>
          {/* Duplicate copy for seamless infinite scrolling */}
          <div className="bs-continuous-item">
            <img 
              className="bs-logo-strip" 
              src={images[stripIndex]} 
              alt={`Brand logos ${stripIndex + 1} (duplicate)`}
              style={{ 
                transform: `scale(${logoScale})`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = `scale(${logoScale * 1.02}) translateY(-1px)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = `scale(${logoScale})`;
              }}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className={`brand-scroller ${className}`}>
      {/* Top lane with first strip */}
      <Lane stripIndex={0} />
      {/* Bottom lane with second strip, reverse direction */}
      <Lane reverse stripIndex={1} />
    </section>
  );
};

export default BrandScroller;
