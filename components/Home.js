'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ProductGrid } from './Cards';
import { categories, products } from '@/lib/data';

const slides = [
  ['office', 'Workspaces built for the long day'],
  ['s-resto', 'Dining rooms guests want to stay in'],
  ['s-class', 'Classrooms ready for every term'],
  ['bluecafe', 'Chairs by the hundred, delivered to you'],
];

export function Hero() {
  const [n, setN] = useState(0);
  useEffect(() => { const t = setTimeout(() => setN((n + 1) % slides.length), 5000); return () => clearTimeout(t); }, [n]);
  return (
    <section className="hero">
      {slides.map(([p], i) => <img key={p} src={`/images/${p}.jpg`} alt="" className={i === n ? 'on' : ''} />)}
      <div key={n}>
        <h1>{slides[n][1]}</h1>
        <p>Furniture for offices, restaurants, cafés, schools and institutions across India.</p>
        <Link className="btn gold" href="/quote">Request a bulk quote</Link> <Link className="btn light" href="/collections">View collections</Link>
      </div>
      <span className="dots">{slides.map(([p], i) => <button key={p} className={i === n ? 'on' : ''} aria-label={`Slide ${i + 1}`} onClick={() => setN(i)} />)}</span>
    </section>
  );
}

export function ProductTabs() {
  const [tab, setTab] = useState(categories[0].slug);
  return (
    <section>
      <h2>Explore our products</h2>
      <div className="tabs">{categories.map((c) => <button key={c.slug} className={tab === c.slug ? 'on' : ''} onClick={() => setTab(c.slug)}>{c.name}</button>)}</div>
      <ProductGrid items={products.filter((p) => p.category === tab)} />
    </section>
  );
}

const spaces = [['Office floor', 60], ['Café or restaurant', 15], ['Classroom', 16], ['Event hall', 10]];
export function SeatPlanner() {
  const [area, setArea] = useState(1000);
  const [s, setS] = useState(0);
  return (
    <section className="planner">
      <div><h2>How many seats will your space need?</h2><p>A rough starting figure for your enquiry. Actual layouts depend on aisles, tables and local safety rules.</p></div>
      <div className="form">
        <label>Space type<select value={s} onChange={(e) => setS(+e.target.value)}>{spaces.map(([name], i) => <option key={name} value={i}>{name}</option>)}</select></label>
        <label>Floor area: {area} sq ft<input type="range" min="200" max="10000" step="100" value={area} onChange={(e) => setArea(+e.target.value)} /></label>
        <strong className="big">About {Math.floor(area / spaces[s][1])} seats</strong>
        <Link className="btn" href="/contact">Ask for a layout quote</Link>
      </div>
    </section>
  );
}
