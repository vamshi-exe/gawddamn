'use client';

import { useEffect, useRef, CSSProperties } from 'react';

type Project = {
  tag: string;
  title: string;
  blurb: string;
  c1: string;
  c2: string;
  mock: string;
  mockNode: React.ReactNode;
};

const PROJECTS: Project[] = [
  {
    tag: 'Ad Films',
    title: 'Amazon Prime Video',
    blurb: 'Ad film — production & post.',
    c1: '#0f766e',
    c2: '#134e4a',
    mock: 'mock-prime',
    mockNode: (
      <>
        <span>prime video</span>
        <div className="reel" />
      </>
    ),
  },
  {
    tag: 'Ad Films',
    title: 'Home Credit',
    blurb: 'TV commercial & digital cutdowns.',
    c1: '#dc2626',
    c2: '#7f1d1d',
    mock: 'mock-homecredit',
    mockNode: (
      <div className="hc-circle">
        HOME
        <br />
        CREDIT
      </div>
    ),
  },
  {
    tag: 'Ad Films',
    title: 'Bajaj Allianz',
    blurb: 'Branded film — "The Unmissable Meeting".',
    c1: '#1d4ed8',
    c2: '#1e3a8a',
    mock: 'mock-bajaj',
    mockNode: (
      <>
        <span className="bajaj-tag">LIFE GOALS. DONE.</span>
        <span className="bajaj-title">
          The Unmissable
          <br />
          <b>MEETING</b>
        </span>
      </>
    ),
  },
  {
    tag: 'Luxury Launch',
    title: 'Akinna Milano',
    blurb: 'International luxury handbag launch — India.',
    c1: '#1f2937',
    c2: '#0b0f19',
    mock: 'mock-akinna',
    mockNode: (
      <>
        <span className="akinna-logo">AKINNA</span>
        <span className="akinna-sub">MILANO</span>
        <div className="bag" />
        <span className="akinna-off">40% OFF</span>
      </>
    ),
  },
  {
    tag: 'Social · Tour & Travel',
    title: 'UNI Holidays',
    blurb: 'Pop-art social system & ad creatives.',
    c1: '#ec4899',
    c2: '#9d174d',
    mock: 'mock-uni',
    mockNode: (
      <>
        <span className="uni-logo">UNI Holidays</span>
        <span className="uni-head">
          EXPERIENCE
          <br />
          EXPLORE
          <br />
          EXHILARATE
        </span>
      </>
    ),
  },
  {
    tag: 'Healthcare',
    title: 'GCCPL · Vaximune',
    blurb: 'Pneumonia vaccine launch — social system.',
    c1: '#16a34a',
    c2: '#14532d',
    mock: 'mock-gccpl',
    mockNode: (
      <>
        <span className="gccpl-logo">GCCPL</span>
        <span className="gccpl-vax">
          VAX<i>!</i>MUNE
        </span>
        <span className="gccpl-tag">#NationAgainstPneumonia</span>
      </>
    ),
  },
  {
    tag: 'Product Branding',
    title: 'Super Scoops',
    blurb: 'Health & supplement brand identity.',
    c1: '#b45309',
    c2: '#451a03',
    mock: 'mock-super',
    mockNode: (
      <>
        <span className="ss-logo">SUPER SCOOPS</span>
        <div className="tub" />
        <div className="tub tub2" />
      </>
    ),
  },
  {
    tag: 'Jewelry · Branding',
    title: 'Aura Studio',
    blurb: 'Packaging & identity for a jewelry brand.',
    c1: '#f97316',
    c2: '#7c2d12',
    mock: 'mock-aura',
    mockNode: (
      <>
        <span className="aura-logo">Aura</span>
        <span className="aura-sub">STUDIO</span>
        <div className="aura-box" />
      </>
    ),
  },
  {
    tag: 'E-commerce',
    title: 'Verage',
    blurb: 'Travel-bag e-commerce listings & assets.',
    c1: '#eab308',
    c2: '#713f12',
    mock: 'mock-verage',
    mockNode: (
      <>
        <span className="ver-logo">VERAGE</span>
        <div className="suitcase" />
        <span className="ver-tag">Time to TRAVEL</span>
      </>
    ),
  },
  {
    tag: 'BTL · Activation',
    title: 'Mountain Dew',
    blurb: 'College & mall activations across India.',
    c1: '#65a30d',
    c2: '#1a2e05',
    mock: 'mock-dew',
    mockNode: (
      <>
        <span className="dew-title">
          DEW
          <br />
          ARENA
        </span>
        <span className="dew-sub">RISK UTHA · NAAM BANA</span>
      </>
    ),
  },
  {
    tag: 'BTL · Event',
    title: "McDonald's",
    blurb: 'Gems Fest — internal event & activations.',
    c1: '#fbbf24',
    c2: '#78350f',
    mock: 'mock-mcd',
    mockNode: (
      <>
        <span className="mcd-arches">M</span>
        <span className="mcd-tag">GEMS FEST</span>
      </>
    ),
  },
  {
    tag: 'Campus · Activation',
    title: 'Stanza Living',
    blurb: 'North & South Campus camps — Delhi.',
    c1: '#0ea5e9',
    c2: '#0c4a6e',
    mock: 'mock-stanza',
    mockNode: (
      <>
        <span className="stz-logo">
          stanza<i>living</i>
        </span>
        <div className="tent" />
      </>
    ),
  },
  {
    tag: 'Hospitality · Film',
    title: 'Leela Palace · Jaipur',
    blurb: 'Property film & brand storytelling.',
    c1: '#a16207',
    c2: '#1c1917',
    mock: 'mock-leela',
    mockNode: (
      <>
        <span className="leela-l">L</span>
        <span className="leela-name">LEELA PALACE</span>
        <span className="leela-sub">JAIPUR</span>
      </>
    ),
  },
  {
    tag: 'Photography',
    title: 'Crowne Plaza · Okhla',
    blurb: 'Still life & lifestyle photography.',
    c1: '#831843',
    c2: '#1c0a14',
    mock: 'mock-photo',
    mockNode: (
      <>
        <div className="bottle" />
        <div className="chocolate" />
        <span className="ph-tag">Creative Shoot</span>
      </>
    ),
  },
];

export default function Work() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let isDown = false;
    let startX = 0;
    let scrollStart = 0;

    const onDown = (e: MouseEvent) => {
      isDown = true;
      wrap.classList.add('grabbing');
      startX = e.pageX;
      scrollStart = wrap.scrollLeft;
    };
    const stop = () => {
      isDown = false;
      wrap.classList.remove('grabbing');
    };
    const onMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const walk = (e.pageX - startX) * 1.6;
      wrap.scrollLeft = scrollStart - walk;
    };
    const onWheel = (e: WheelEvent) => {
      const goingHoriz = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!goingHoriz) return;
      e.preventDefault();
      wrap.scrollLeft += e.deltaX;
    };

    wrap.addEventListener('mousedown', onDown);
    wrap.addEventListener('mouseleave', stop);
    wrap.addEventListener('mouseup', stop);
    wrap.addEventListener('mousemove', onMove);
    wrap.addEventListener('wheel', onWheel, { passive: false });

    // tilt on cards
    const cards = wrap.querySelectorAll<HTMLElement>('.card');
    const tiltHandlers: Array<[HTMLElement, (e: MouseEvent) => void, () => void]> = [];
    cards.forEach((card) => {
      const cardMove = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-8px) rotateX(${py * -6}deg) rotateY(${
          px * 8
        }deg)`;
        card.style.transformStyle = 'preserve-3d';
      };
      const cardLeave = () => {
        card.style.transform = '';
      };
      card.addEventListener('mousemove', cardMove);
      card.addEventListener('mouseleave', cardLeave);
      tiltHandlers.push([card, cardMove, cardLeave]);
    });

    return () => {
      wrap.removeEventListener('mousedown', onDown);
      wrap.removeEventListener('mouseleave', stop);
      wrap.removeEventListener('mouseup', stop);
      wrap.removeEventListener('mousemove', onMove);
      wrap.removeEventListener('wheel', onWheel);
      tiltHandlers.forEach(([c, m, l]) => {
        c.removeEventListener('mousemove', m);
        c.removeEventListener('mouseleave', l);
      });
    };
  }, []);

  return (
    <section className="work" id="work">
      <div className="work-head">
        <span className="eyebrow" data-reveal>
          [ 01 — Selected Work ]
        </span>
        <h2 className="big-text" data-split>
          Some goddamn good work.
        </h2>
        <p className="work-sub" data-reveal>
          A glimpse — drag, scroll or swipe.
        </p>
      </div>

      <div className="work-track-wrap" ref={wrapRef}>
        <div className="work-track">
          {PROJECTS.map((p) => {
            const style: CSSProperties = {
              ['--c1' as string]: p.c1,
              ['--c2' as string]: p.c2,
            };
            return (
              <article className="card" key={p.title} style={style} data-hover>
                <div className="card-tag">{p.tag}</div>
                <div className="card-art">
                  <div className={`card-mock ${p.mock}`}>{p.mockNode}</div>
                </div>
                <div className="card-meta">
                  <h4>{p.title}</h4>
                  <p>{p.blurb}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="drag-hint">
        <span>← drag · scroll · swipe →</span>
      </div>
    </section>
  );
}
