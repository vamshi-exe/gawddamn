'use client';

import { useEffect, useRef } from 'react';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#clients', label: 'Clients' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="nav" ref={navRef}>
      <a href="#" className="nav-logo" data-hover>
        <span>
          GODD<i className="tri" />MN
        </span>
        <span>
          AG<i className="dash" />NCY
        </span>
      </a>
      <nav className="nav-links">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} data-hover>
            {l.label}
          </a>
        ))}
      </nav>
      <a href="#contact" className="nav-cta" data-hover>
        <span>Start a project</span>
        <i>→</i>
      </a>
    </header>
  );
}
