import Link from 'next/link';
import Banner from '@/components/Banner';
import { posts } from '@/lib/posts';
export const metadata = { title: 'Blog' };
export default function Blog() {
  return (
    <>
      <Banner img="/images/s-bistro.jpg" title="The Plastura journal" text="Buying guides and space planning ideas." />
      <section><div className="grid three blog">{posts.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="product"><div className="photo"><img src={p.img} alt="" /></div><small>{p.tag}</small><h3>{p.title}</h3><p>{p.excerpt}</p><u>Read article</u></Link>)}</div></section>
    </>
  );
}
