'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Footer() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const els = document.querySelectorAll<HTMLElement>('[data-foot]');
    els.forEach((el, i) => {
      gsap.fromTo(
        el,
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 1.4,
          ease: 'expo.out',
          delay: i * 0.08,
          scrollTrigger: { trigger: el, start: 'top 90%' },
        }
      );
    });
  }, []);

  return (
    <footer className="foot">
      <div className="foot-massive">
        <span data-foot>GODDAMN</span>
        <span data-foot>AGENCY</span>
      </div>
      <div className="foot-meta">
        <span>© 2026 Goddamn Agency. All rights reserved.</span>
        <span>Software · Creative · Impact</span>
        <span>Made with too much chai.</span>
      </div>
    </footer>
  );
}
