const COLS = [
  {
    title: 'What we do',
    body:
      'We help brands cut through the internet noise, stand out from competitors, and deliver the best quality user experience through branding, digital marketing, web design & development, product photography, and ad films.',
  },
  {
    title: 'How we do it',
    body:
      'By using strategies unique to your brand needs — chosen and evolved with market trends in mind — we deliver effective results that culminate in highly successful outcomes for your business.',
  },
  {
    title: 'Why it works',
    body:
      'We craft your message to speak to your public through passion, laughter, storytelling, and problem-solving. We intend to be by your side, on your way up.',
  },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="section-head">
        <span className="eyebrow" data-reveal>
          [ 03 — Who we are ]
        </span>
        <h2 className="big-text" data-split>
          The traditional agency model — rewired for the digital age.
        </h2>
      </div>
      <div className="about-grid">
        {COLS.map((c) => (
          <div className="about-col" key={c.title} data-reveal>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
