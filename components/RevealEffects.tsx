'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function RevealEffects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. data-reveal: fade + rise
    const reveals = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const triggers: ScrollTrigger[] = [];
    reveals.forEach((el) => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        onEnter: () => el.classList.add('in'),
      });
      triggers.push(st);
    });

    // 2. data-split: split each char and animate up via ScrollTrigger
    const splits = document.querySelectorAll<HTMLElement>('[data-split]');
    splits.forEach((el) => {
      if (el.dataset.splitDone === '1') return;
      const text = (el.textContent || '').trim();
      el.innerHTML = '';
      text.split(/(\s+)/).forEach((part) => {
        if (/^\s+$/.test(part)) {
          const s = document.createElement('span');
          s.className = 'char space';
          s.innerHTML = '&nbsp;';
          el.appendChild(s);
          return;
        }
        const word = document.createElement('span');
        word.style.display = 'inline-block';
        word.style.overflow = 'hidden';
        part.split('').forEach((ch) => {
          const c = document.createElement('span');
          c.className = 'char';
          c.textContent = ch;
          word.appendChild(c);
        });
        el.appendChild(word);
      });
      el.dataset.splitDone = '1';

      gsap.to(el.querySelectorAll('.char'), {
        yPercent: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.018,
        scrollTrigger: { trigger: el, start: 'top 80%' },
      });
    });

    // 3. Magnetic buttons (hero + anywhere else)
    const magnetic = document.querySelectorAll<HTMLElement>('.btn-magnet');
    const handlers: Array<[HTMLElement, (e: MouseEvent) => void, () => void]> = [];
    magnetic.forEach((btn) => {
      const onMove = (e: MouseEvent) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      };
      const onLeave = () => {
        btn.style.transform = '';
      };
      btn.addEventListener('mousemove', onMove);
      btn.addEventListener('mouseleave', onLeave);
      handlers.push([btn, onMove, onLeave]);
    });

    return () => {
      triggers.forEach((t) => t.kill());
      handlers.forEach(([b, m, l]) => {
        b.removeEventListener('mousemove', m);
        b.removeEventListener('mouseleave', l);
      });
    };
  }, []);

  return null;
}
