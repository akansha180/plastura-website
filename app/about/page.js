import Banner from '@/components/Banner';
export const metadata = { title: 'About us' };
const values = [['Honest advice', 'We recommend what suits the use and budget.'], ['Durability first', 'Furniture should survive daily work.'], ['Thoughtful design', 'Good looks and comfort belong together.'], ['Reliable follow-through', 'Clear timelines and clear communication.']];
export default function About() {
  return (
    <>
      <Banner img="/images/s-meet.jpg" title="About Plastura" text="A furniture supplier for businesses and institutions in India." />
      <section className="split feature"><div><h2>Our company</h2><p>Plastura supplies stylish, durable and functional furniture for offices, restaurants, cafés, schools and institutions, including plastic chairs in bulk.</p><p>We work with business owners, administrators, architects and dealers.</p></div><img src="/images/s-cafe.jpg" alt="Café interior with wooden tables" /></section>
      <section className="dark"><h2>Our values</h2><div className="grid four">{values.map(([t, d]) => <div className="offer" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></section>
      <section className="split feature founder">
        <img src="/images/s-desk.jpg" alt="Chair beside a white table" />
        <div><h2>A message from our founder</h2><blockquote>We started Plastura so that businesses could furnish their spaces with confidence. Every order, large or small, deserves care, clear answers and furniture that lasts.</blockquote><p><strong>Founder name</strong>, Founder, Plastura</p></div>
      </section>
    </>
  );
}
