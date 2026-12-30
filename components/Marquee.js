export default function Marquee({ items, reverse, className = '' }) {
  return (
    <div className={`marquee ${className}`}>
      <div className={reverse ? 'track reverse' : 'track'}>{[...items, ...items, ...items, ...items].map((t, i) => <span key={i}>{t}</span>)}</div>
    </div>
  );
}
