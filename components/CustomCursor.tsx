'use client';

import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dotPosition, setDotPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setDotPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      <div 
        id="cursor" 
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
          position: 'fixed',
          pointerEvents: 'none',
          zIndex: 10000,
          opacity: 1
        }}
      ></div>
      <div 
        id="cursor-dot" 
        style={{ 
          left: `${dotPosition.x}px`, 
          top: `${dotPosition.y}px`,
          transform: 'translate(-50%, -50%)',
          position: 'fixed',
          pointerEvents: 'none',
          zIndex: 10001,
          opacity: 1
        }}
      ></div>
    </>
  );
}
