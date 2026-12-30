import Banner from '@/components/Banner';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductGrid } from '@/components/Cards';
import { categories, products } from '@/lib/data';

export const generateStaticParams = () => categories.map(({ slug }) => ({ slug }));
const find = async (params) => { const { slug } = await params; return categories.find((c) => c.slug === slug); };

export async function generateMetadata({ params }) {
  const c = await find(params);
  return c ? { title: c.name, description: c.intro } : {};
}

export default async function Category({ params }) {
  const c = await find(params);
  if (!c) notFound();
  return (
    <>
      <Banner img={c.img} title={c.name} text={c.intro}><Link className="btn gold" href="/contact">Ask for custom requirements</Link></Banner>
      <section><ProductGrid items={products.filter((p) => p.category === c.slug)} /></section>
    </>
  );
}
