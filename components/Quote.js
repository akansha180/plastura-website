'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import Link from 'next/link';

const Ctx = createContext(null);
export const useQuote = () => useContext(Ctx);

export function QuoteProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem('quote')) || []); } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem('quote', JSON.stringify(items)); } catch {}
  }, [items, ready]);
  const add = (p) => setItems((l) => l.some((i) => i.id === p.id) ? l : [...l, { id: p.id, name: p.name, moq: p.moq, qty: p.moq }]);
  const setQty = (id, qty) => setItems((l) => l.map((i) => i.id === id ? { ...i, qty } : i));
  const remove = (id) => setItems((l) => l.filter((i) => i.id !== id));
  return <Ctx.Provider value={{ items, add, setQty, remove }}>{children}</Ctx.Provider>;
}

export function AddButton({ product }) {
  const { items, add } = useQuote();
  const added = items.some((i) => i.id === product.id);
  return <button className="btn small" onClick={() => add(product)} disabled={added}>{added ? 'Added to quote' : 'Add to quote'}</button>;
}

export function QuoteLink() {
  const { items } = useQuote();
  return <Link className="btn gold" href="/quote">Quote list ({items.length})</Link>;
}
