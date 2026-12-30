import Link from 'next/link';
import { AddButton } from './Quote';
import { categories } from '@/lib/data';

export function CategoryGrid() {
  return (
    <div className="grid four">
      {categories.map((c) => (
        <Link key={c.slug} href={`/categories/${c.slug}`} className="tile">
          <img src={c.img} alt={c.name} />
          <h3>{c.name}</h3>
          <p>{c.intro}</p>
        </Link>
      ))}
    </div>
  );
}

export function ProductGrid({ items }) {
  return (
    <div className="grid three">
      {items.map((p) => (
        <article key={p.id} className="product">
          <div className="photo">
            <img src={p.img} alt={p.name} loading="lazy" />
          </div>
          <h3>{p.name}</h3>
          <p>{p.detail}</p>
          <div className="row"><span>Min. order {p.moq}</span><AddButton product={p} /></div>
        </article>
      ))}
    </div>
  );
}
