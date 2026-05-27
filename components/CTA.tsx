export default function CTA() {
  return (
    <section className="cta" id="contact">
      <div className="cta-inner">
        <span className="eyebrow" data-reveal>
          [ 06 — Say hello ]
        </span>
        <h2 className="cta-title" data-reveal>
          Got a goddamn good idea?
          <br />
          <span className="gradient">Let&apos;s build it.</span>
        </h2>
        <p data-reveal>
          Ad films, websites, campaigns, launches, activations — if it can move a brand
          forward, we&apos;re in.
        </p>
        <div className="cta-actions">
          <a href="mailto:hello@goddamn.agency" className="btn-magnet big" data-hover>
            <span>hello@goddamn.agency</span>
            <i>→</i>
          </a>
        </div>

        <div className="contact-grid">
          <div>
            <small>Studio</small>
            <p>Delhi NCR, India</p>
          </div>
          <div>
            <small>Hours</small>
            <p>Mon–Fri · 10:00 – 19:00 IST</p>
          </div>
          <div>
            <small>Social</small>
            <p>
              <a href="#" data-hover>
                Instagram
              </a>{' '}
              ·{' '}
              <a href="#" data-hover>
                LinkedIn
              </a>{' '}
              ·{' '}
              <a href="#" data-hover>
                Behance
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
