'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const playHero = () => {
      gsap.to('.hero-title .word', {
        yPercent: 0,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.08,
        delay: 0.05,
      });
      subRef.current?.classList.add('in');
      gsap.fromTo(
        '.hero-tag',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', delay: 0.2 }
      );
      gsap.fromTo(
        '.hero-actions > *',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', delay: 0.6, stagger: 0.1 }
      );
      gsap.fromTo(
        '.hero-stats .stat',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', delay: 0.8, stagger: 0.1 }
      );

      document.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
        const target = +(el.dataset.counter || '0');
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: 'expo.out',
          delay: 1,
          onUpdate: () => {
            el.textContent = String(Math.floor(obj.v));
          },
        });
      });
    };

    const onLoaderDone = () => playHero();
    window.addEventListener('loader:done', onLoaderDone);

    // glow parallax
    const onMouse = (e: MouseEvent) => {
      const glow = glowRef.current;
      if (!glow) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      glow.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    };
    window.addEventListener('mousemove', onMouse);

    return () => {
      window.removeEventListener('loader:done', onLoaderDone);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-glow" ref={glowRef} />
      <div className="hero-grid" />
      <div className="hero-inner">
        <div className="hero-tag" data-reveal>
          <i className="dot" /> Available for Q3 2026 · Delhi / Remote
        </div>
        <h1 className="hero-title">
          <span className="line">
            <span className="word">We&nbsp;</span>
            <span className="word">make</span>
          </span>
          <span className="line">
            <span className="word">brands</span>
          </span>
          <span className="line">
            <span className="word italic">un</span>
            <span className="word gradient">ignorable.</span>
          </span>
        </h1>
        <p className="hero-sub" ref={subRef} data-reveal>
          A studio at the intersection of <b>software</b>, <b>creative</b> and{' '}
          <b>impact</b>. We craft messages that speak to your public through passion,
          laughter, storytelling, and problem-solving.
        </p>
        <div className="hero-actions">
          <a href="#work" className="btn-magnet" data-hover>
            <span>See the work</span>
            <i>→</i>
          </a>
          <a href="#contact" className="btn-ghost" data-hover>
            <span>Let&apos;s talk</span>
          </a>
        </div>
      </div>

      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-line">
          <i />
        </div>
      </div>

      <div className="hero-stats">
        <div className="stat">
          <b data-counter="40">0</b>
          <small>+ Brands</small>
        </div>
        <div className="stat">
          <b data-counter="120">0</b>
          <small>+ Campaigns</small>
        </div>
        <div className="stat">
          <b data-counter="9">0</b>
          <small>Service Lines</small>
        </div>
      </div>
    </section>
  );
}
