import Link from 'next/link';
import { notFound } from 'next/navigation';
import Banner from '@/components/Banner';
import { posts } from '@/lib/posts';
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
const find = async (params) => { const { slug } = await params; return posts.find((p) => p.slug === slug); };
export async function generateMetadata({ params }) {
  const p = await find(params);
  return p ? { title: p.title, description: p.excerpt } : {};
}
export default async function Post({ params }) {
  const post = await find(params);
  if (!post) notFound();
  return (
    <>
      <Banner img={post.img} title={post.title} text={post.tag} />
      <section className="article">
        <article className="prose">
          <p className="lead">{post.excerpt}</p>
          {post.sections.map(([h, t]) => <div key={h}><h2>{h}</h2><p>{t}</p></div>)}
          <div className="form"><h3>Need furniture for your project?</h3><Link className="btn" href="/contact">Send an enquiry</Link></div>
        </article>
        <aside><h3>More articles</h3>{posts.filter((p) => p.slug !== post.slug).map((p) => <Link key={p.slug} href={`/blog/${p.slug}`}><img src={p.img} alt="" /><span>{p.title}</span></Link>)}</aside>
      </section>
    </>
  );
}
