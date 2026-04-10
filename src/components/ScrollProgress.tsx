import React from 'react';

/**
 * ScrollProgress — a 2px gradient bar at the very top of the viewport
 * that fills from left to right as the user scrolls.
 * GSAP scrubs it via #scroll-progress-bar.
 */
const ScrollProgress: React.FC = () => (
  <div
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '3px',
      zIndex: 99998,
      background: 'rgba(0,0,0,0.06)',
      pointerEvents: 'none',
    }}
  >
    <div
      id="scroll-progress-bar"
      style={{
        height: '100%',
        width: '100%',
        transformOrigin: 'left center',
        transform: 'scaleX(0)',
        background: 'linear-gradient(90deg, #4f46e5, #06b6d4, #10b981)',
        boxShadow: '0 0 12px rgba(79,70,229,0.6)',
      }}
    />
  </div>
);

export default ScrollProgress;
