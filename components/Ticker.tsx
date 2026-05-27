export default function Ticker() {
  const items = ['SOFTWARE', 'CREATIVE', 'IMPACT'];
  // repeat to ensure smooth loop
  const repeated = Array.from({ length: 9 }, (_, i) => items[i % items.length]);

  return (
    <section className="ticker" aria-hidden>
      <div className="ticker-track">
        {repeated.map((word, i) => (
          <div className="ticker-item" key={i}>
            {word} <i className="ticker-star">✦</i>
          </div>
        ))}
      </div>
    </section>
  );
}
