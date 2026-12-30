'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { QuoteLink } from './Quote';
import { categories, products, collections } from '@/lib/data';

function Menu() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav className={open ? 'open' : ''}>
        <Link href="/">Home</Link>
        <div className="has-mega">
          <Link href="/products">Products</Link>
          <div className="mega">
            {categories.map((c) => (
              <div key={c.slug}>
                <Link href={`/categories/${c.slug}`}><img src={c.img} alt="" /><strong>{c.name}</strong></Link>
                {products.filter((p) => p.category === c.slug).map((p) => <Link key={p.id} href={`/categories/${c.slug}`}>{p.name}</Link>)}
              </div>
            ))}
          </div>
        </div>
        <div className="has-mega">
          <Link href="/collections">Collections</Link>
          <div className="mega three-col">
            {collections.slice(0, 3).map((c) => <Link key={c.name} href="/collections"><img src={c.img} alt="" /><strong>{c.name}</strong><small>{c.text}</small></Link>)}
          </div>
        </div>
        <Link href="/about">About us</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/contact">Contact us</Link>
      </nav>
    </>
  );
}

export default function Header() {
  const path = usePathname();
  return (
    <header>
      <Link href="/" className="logo"><img src="/images/logo.png" alt="Plastura" /></Link>
      <Menu key={path} />
      <QuoteLink />
    </header>
  );
}
