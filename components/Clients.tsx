const ROW_1 = [
  'Amazon Prime Video',
  'Cipla',
  'Future Generali',
  'Iodex',
  'India Gate',
  'Home Credit',
  'Godrej',
  "McDonald's",
  'Meesho',
  'PepsiCo',
  'Mountain Dew',
  'Mahindra Logistics',
  'Leela Palace',
  'Aashirvaad',
  'Grace Fine Jewells',
];

const ROW_2 = [
  'Unilever',
  'Bajaj Allianz',
  'Stanza Living',
  'Akinna Milano',
  'UNI Holidays',
  'Global Eduversity',
  'Gold Cash',
  'Super Scoops',
  'Muggu',
  'Lioness',
  'Le Seasons',
  'Polkiiva',
  'Woodman India',
  'Verage',
  'GCCPL · Vaximune',
];

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className={`logo-marquee${reverse ? ' reverse' : ''}`}>
      <div className="lm-track">
        {doubled.map((name, i) => (
          <span key={`${name}-${i}`}>
            {name}
            <i style={{ marginLeft: 42 }}>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Clients() {
  return (
    <section className="clients" id="clients">
      <div className="section-head">
        <span className="eyebrow" data-reveal>
          [ 04 — Trusted by ]
        </span>
        <h2 className="big-text" data-split>
          Brands we&apos;ve made unignorable.
        </h2>
      </div>

      <Marquee items={ROW_1} />
      <Marquee items={ROW_2} reverse />
    </section>
  );
}
