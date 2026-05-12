'use client';

import { useState } from 'react';

const logos = ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png'];

export default function Marquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="marquee-section">
      <div className={`marquee-track ${isPaused ? 'paused' : ''}`}>
        {/* Set 1, 2, 3 to ensure seamless loop */}
        {[...logos, ...logos, ...logos].map((logo, index) => (
          <div 
            key={index} 
            className="logo-card"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div style={{ 
              width: '100%', 
              height: '100%', 
              background: '#1a1a1a', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              color: 'rgba(255,255,255,0.1)', 
              fontSize: '1.5rem',
              fontWeight: 'bold'
            }}>
              {logo.replace('.png', '')}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
