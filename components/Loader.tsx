'use client';

import { useEffect, useRef } from 'react';

export default function Loader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loader = loaderRef.current;
    const counter = counterRef.current;
    if (!loader || !counter) return;

    let n = 0;
    const tick = setInterval(() => {
      n = Math.min(100, n + Math.floor(Math.random() * 14) + 4);
      counter.textContent = String(n);
      if (n >= 100) {
        clearInterval(tick);
        setTimeout(hideLoader, 350);
      }
    }, 120);

    function hideLoader() {
      if (!loader) return;
      loader.classList.add('done');
      window.dispatchEvent(new CustomEvent('loader:done'));
      setTimeout(() => {
        if (loader) loader.style.display = 'none';
      }, 700);
    }

    // safety fallback
    const safety = setTimeout(() => {
      if (!loader.classList.contains('done')) hideLoader();
    }, 3500);

    return () => {
      clearInterval(tick);
      clearTimeout(safety);
    };
  }, []);

  return (
    <div className="loader" ref={loaderRef}>
      <div className="loader-content">
        <div className="loader-text" data-text="GODDAMN">
          GODDAMN
        </div>
        <div className="loader-text" data-text="AGENCY">
          AGENCY
        </div>
        <div className="loader-bar">
          <span />
        </div>
        <div className="loader-counter" ref={counterRef}>
          0
        </div>
      </div>
    </div>
  );
}
