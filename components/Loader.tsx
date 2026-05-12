'use client';

import { useEffect, useState } from 'react';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let currentProgress = 0;
    const updateLoader = () => {
      currentProgress += Math.floor(Math.random() * 15) + 5;
      if (currentProgress > 100) currentProgress = 100;
      
      setProgress(currentProgress);

      if (currentProgress < 100) {
        setTimeout(updateLoader, 80 + Math.random() * 100);
      } else {
        setTimeout(() => {
          setHidden(true);
          onComplete();
        }, 500);
      }
    };

    updateLoader();
  }, [onComplete]);

  return (
    <div className={`loader ${hidden ? 'hidden' : ''}`} id="loader">
      <div className="loader-content">
        <span className="loader-logo">FOUR ROOT DIGITAL</span>
        <div className="loader-bar-wrap">
          <div 
            className="loader-bar" 
            id="loaderBar" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="loader-percent" id="loaderPercent">{progress}</div>
      </div>
    </div>
  );
}
