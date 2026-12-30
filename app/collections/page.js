import Link from 'next/link';
import Banner from '@/components/Banner';
import { CategoryGrid } from '@/components/Cards';
import { collections } from '@/lib/data';
export const metadata = { title: 'Collections' };
export default function Collections() {
  return (
    <>
      <Banner img="/images/s-shelf.jpg" title="Our collections" text="Furniture grouped by the way a space is used." />
      <section><div className="mosaic">{collections.map((c) => <Link key={c.name} href={c.href} className="cover"><img src={c.img} alt="" /><h3>{c.name}<small>{c.text}</small></h3></Link>)}</div></section>
      <section><h2>Shop by category</h2><CategoryGrid /></section>
    </>
  );
}
