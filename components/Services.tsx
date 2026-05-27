'use client';

import { useEffect, useRef } from 'react';

const PILLARS = [
  {
    num: '01',
    title: 'Software',
    body:
      'Web design & development, e-commerce builds, landing pages, custom microsites, conversion-first interfaces.',
    tags: ['Web Design & Dev', 'E-commerce', 'Microsites', 'UI / UX'],
  },
  {
    num: '02',
    title: 'Creative',
    body:
      'Ad films, social creatives, branding, product photography, packaging, post-production — soup to nuts.',
    tags: [
      'Ad Films & Corporate Films',
      'Social Media Creatives',
      'Product & Packaging',
      'Photography',
    ],
  },
  {
    num: '03',
    title: 'Impact',
    body:
      'Performance campaigns, lead generation, ATL & BTL, corporate events, on-ground activations that move people.',
    tags: [
      'Ad Campaigns (ATL/BTL)',
      'Lead Generation',
      'Social Media Management',
      'Corporate Events',
    ],
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const pillars = root.querySelectorAll<HTMLElement>('.pillar');

    const handlers: Array<[HTMLElement, (e: MouseEvent) => void, () => void]> = [];

    pillars.forEach((p) => {
      const onMove = (e: MouseEvent) => {
        const r = p.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        p.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(167,139,250,.12), #070707 55%)`;
      };
      const onLeave = () => {
        p.style.background = '#070707';
      };
      p.addEventListener('mousemove', onMove);
      p.addEventListener('mouseleave', onLeave);
      handlers.push([p, onMove, onLeave]);
    });

    return () => {
      handlers.forEach(([p, onMove, onLeave]) => {
        p.removeEventListener('mousemove', onMove);
        p.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return (
    <section className="services" id="services" ref={sectionRef}>
      <div className="section-head">
        <span className="eyebrow" data-reveal>
          [ 02 — Capabilities ]
        </span>
        <h2 className="big-text" data-split>
          Everything a modern brand needs. Under one goddamn roof.
        </h2>
      </div>
      <div className="pillars">
        {PILLARS.map((p) => (
          <article className="pillar" key={p.num} data-reveal>
            <div className="pillar-num">{p.num}</div>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
            <ul>
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
