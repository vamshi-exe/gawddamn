/* ===================================================
   GODDAMN AGENCY — Interactions & Animations
   =================================================== */

gsap.registerPlugin(ScrollTrigger);

/* ---------- LENIS SMOOTH SCROLL ---------- */
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);
lenis.on('scroll', ScrollTrigger.update);

/* ---------- LOADER ---------- */
const loader = document.getElementById('loader');
const loaderCounter = loader.querySelector('.loader-counter');
let n = 0;
const tick = setInterval(() => {
  n = Math.min(100, n + Math.floor(Math.random() * 14) + 4);
  loaderCounter.textContent = n;
  if (n >= 100) {
    clearInterval(tick);
    setTimeout(hideLoader, 350);
  }
}, 120);

function hideLoader() {
  loader.classList.add('done');
  setTimeout(() => { loader.style.display = 'none'; }, 700);
  playHero();
}

/* ---------- HERO IN ---------- */
function playHero() {
  // animate hero words up
  gsap.to('.hero-title .word', {
    yPercent: 0, duration: 1.2, ease: 'expo.out',
    stagger: 0.08, delay: 0.05
  });
  // sub + tag + actions
  document.querySelector('.hero-sub').classList.add('in');
  gsap.fromTo('.hero-tag', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', delay: 0.2 });
  gsap.fromTo('.hero-actions > *', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', delay: 0.6, stagger: 0.1 });
  gsap.fromTo('.hero-stats .stat', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', delay: 0.8, stagger: 0.1 });
  // counters
  document.querySelectorAll('[data-counter]').forEach(el => {
    const target = +el.dataset.counter;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target, duration: 2.2, ease: 'expo.out', delay: 1,
      onUpdate: () => { el.textContent = Math.floor(obj.v); }
    });
  });
}

/* ---------- CUSTOM CURSOR ---------- */
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
let dx = cx, dy = cy;
window.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; });
function loopCursor() {
  dx += (cx - dx) * 0.15;
  dy += (cy - dy) * 0.15;
  cursor.style.transform = `translate(${dx}px, ${dy}px) translate(-50%,-50%)`;
  cursorDot.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
  requestAnimationFrame(loopCursor);
}
loopCursor();
document.querySelectorAll('a, button, [data-hover], .pillar, .card, .about-col, .step').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

/* ---------- NAV SCROLL ---------- */
const nav = document.getElementById('nav');
ScrollTrigger.create({
  start: 80, end: 99999,
  onUpdate: self => nav.classList.toggle('scrolled', self.scroll() > 80)
});

/* ---------- REVEAL ON SCROLL ---------- */
document.querySelectorAll('[data-reveal]').forEach(el => {
  ScrollTrigger.create({
    trigger: el, start: 'top 88%',
    onEnter: () => el.classList.add('in'),
  });
});

/* ---------- BIG TEXT SPLIT (chars) ---------- */
document.querySelectorAll('[data-split]').forEach(el => {
  const text = el.textContent.trim();
  el.innerHTML = '';
  text.split(/(\s+)/).forEach(part => {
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
    part.split('').forEach(ch => {
      const c = document.createElement('span');
      c.className = 'char';
      c.textContent = ch;
      word.appendChild(c);
    });
    el.appendChild(word);
  });

  gsap.to(el.querySelectorAll('.char'), {
    yPercent: 0,
    duration: 1.1,
    ease: 'expo.out',
    stagger: 0.018,
    scrollTrigger: { trigger: el, start: 'top 80%' }
  });
});

/* ---------- HORIZONTAL DRAGGABLE WORK ---------- */
const track = document.getElementById('workTrack');
const trackWrap = track.parentElement;
let isDown = false, startX = 0, scrollStart = 0;

trackWrap.addEventListener('mousedown', e => {
  isDown = true; trackWrap.classList.add('grabbing');
  startX = e.pageX; scrollStart = trackWrap.scrollLeft;
});
trackWrap.addEventListener('mouseleave', () => { isDown = false; trackWrap.classList.remove('grabbing'); });
trackWrap.addEventListener('mouseup', () => { isDown = false; trackWrap.classList.remove('grabbing'); });
trackWrap.addEventListener('mousemove', e => {
  if (!isDown) return;
  e.preventDefault();
  const walk = (e.pageX - startX) * 1.6;
  trackWrap.scrollLeft = scrollStart - walk;
});
// wheel: horizontal nudge when hovering
trackWrap.addEventListener('wheel', e => {
  const goingHoriz = Math.abs(e.deltaX) > Math.abs(e.deltaY);
  if (!goingHoriz) return;
  e.preventDefault();
  trackWrap.scrollLeft += e.deltaX;
}, { passive: false });
// keep horizontally scrollable
trackWrap.style.overflowX = 'auto';
trackWrap.style.scrollBehavior = 'smooth';
trackWrap.style.scrollbarWidth = 'none';

// Parallax/tilt on cards
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${py * -6}deg) rotateY(${px * 8}deg)`;
    card.style.transformStyle = 'preserve-3d';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ---------- MAGNETIC BUTTONS ---------- */
document.querySelectorAll('.btn-magnet').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});

/* ---------- HERO PARALLAX ON GLOW ---------- */
const glow = document.querySelector('.hero-glow');
window.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 40;
  const y = (e.clientY / window.innerHeight - 0.5) * 40;
  if (glow) glow.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
});

/* ---------- FOOTER MASSIVE REVEAL ---------- */
document.querySelectorAll('[data-foot]').forEach((el, i) => {
  gsap.fromTo(el, { yPercent: 100 }, {
    yPercent: 0, duration: 1.4, ease: 'expo.out', delay: i * 0.08,
    scrollTrigger: { trigger: el, start: 'top 90%' }
  });
});

/* ---------- SMOOTH ANCHORS via Lenis ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -40, duration: 1.4 });
  });
});

/* ---------- PILLAR HOVER GLOW (mouse-following) ---------- */
document.querySelectorAll('.pillar').forEach(p => {
  p.addEventListener('mousemove', e => {
    const r = p.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    p.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(167,139,250,.12), #070707 55%)`;
  });
  p.addEventListener('mouseleave', () => { p.style.background = '#070707'; });
});

/* ---------- SAFETY: fallback to remove loader if anything stalls ---------- */
setTimeout(() => { if (!loader.classList.contains('done')) hideLoader(); }, 3500);
