const STEPS = [
  { n: '01', title: 'Discover', body: 'We listen, audit, dissect your brand & market.' },
  { n: '02', title: 'Strategize', body: 'Positioning, channels, narrative, KPIs.' },
  { n: '03', title: 'Create', body: 'Concept, design, write, film, develop.' },
  { n: '04', title: 'Launch', body: 'Ship, amplify, activate — online & on-ground.' },
  { n: '05', title: 'Iterate', body: 'Measure, learn, double down on what works.' },
];

export default function Process() {
  return (
    <section className="process">
      <div className="section-head">
        <span className="eyebrow" data-reveal>
          [ 05 — How it works ]
        </span>
        <h2 className="big-text" data-split>
          From blank page to &ldquo;holy sh*t.&rdquo;
        </h2>
      </div>
      <div className="steps">
        {STEPS.map((s) => (
          <div className="step" key={s.n} data-reveal>
            <b>{s.n}</b>
            <h4>{s.title}</h4>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
