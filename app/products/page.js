import Banner from '@/components/Banner';
import { ProductGrid } from '@/components/Cards';
import { categories, products } from '@/lib/data';
export const metadata = { title: 'All products' };
export default function Products() {
  return (<><Banner img="/images/courtyard.jpg" title="All products" />{categories.map((c) => (
    <section key={c.slug}><h2>{c.name}</h2><ProductGrid items={products.filter((p) => p.category === c.slug)} /></section>
  ))}</>);
}
