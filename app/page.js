import Link from 'next/link';
import { Hero, ProductTabs, SeatPlanner } from '@/components/Home';
import Marquee from '@/components/Marquee';
import { CategoryGrid, ProductGrid } from '@/components/Cards';
import { categories, collections, products } from '@/lib/data';

const why = [['Built for heavy use', 'Materials and frames chosen for daily business traffic.'], ['Bulk order friendly', 'One quotation for mixed products and large quantities.'], ['Designed to match', 'Colours and finishes that suit your interiors.'], ['One point of contact', 'From sample to delivery, you deal with our team.']];
const offer = [['Space consultation', 'Help choosing products and quantities.'], ['Custom colours and finishes', 'Available on selected products and order sizes.'], ['Sample approval', 'See and test before the full order.'], ['Dispatch planning', 'Delivery scheduled around your project.']];
// Sample content: replace with real client feedback and partner logos before launch.
const reviews = [['Sample review: the chairs suit our café and are easy to clean.', 'Client name, café owner'], ['Sample review: ordering for two floors was simple.', 'Client name, admin manager'], ['Sample review: sturdy desks, delivered as scheduled.', 'Client name, school trustee']];

export default function Home() {
  return (
    <>
      <Hero />
      <section className="partners"><h2>Brands and partners</h2><Marquee items={['Partner one', 'Partner two', 'Partner three', 'Partner four', 'Partner five']} /></section>
      <section className="split feature">
        <img src="/images/cabin.jpg" alt="Executive office with beige chairs and a lit bookshelf" />
        <div><h2>Spaces that look as good as they work</h2><p>From a director’s cabin to a 200-seat canteen, we help you match style, durability and budget.</p><Link className="btn" href="/about">About Plastura</Link></div>
      </section>
      <section className="why">
        <h2>Why choose Plastura</h2>
        <div className="bento">
          <img src="/images/s-shelf.jpg" alt="Styled shelving in a workspace" />
          {why.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>
      <section><h2>Shop by space</h2><CategoryGrid /></section>
      <section>
        <h2>Furniture for every space</h2>
        {categories.map((c) => (
          <div className="split editorial" key={c.slug}>
            <img src={c.img} alt={c.name} />
            <div><h3>{c.name}</h3><p>{c.intro}</p><Link className="btn line" href={`/categories/${c.slug}`}>View {c.name.toLowerCase()}</Link></div>
          </div>
        ))}
      </section>
      <section className="dark"><h2>What we offer</h2><div className="grid four">{offer.map(([t, d]) => <div className="offer" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></section>
      <section>
        <h2>Explore our collections</h2>
        <div className="scroller">{collections.map((c) => <Link key={c.name} href="/collections" className="cover"><img src={c.img} alt="" /><h3>{c.name}</h3></Link>)}</div>
      </section>
      <ProductTabs />
      <section><h2>Frequently enquired</h2><ProductGrid items={[0, 3, 6, 9, 1, 2].map((i) => products[i])} /></section>
      <div className="cross">
        <Marquee className="gold" items={['Office furniture', 'Café seating', 'School desks', 'Bulk plastic chairs']} />
        <Marquee className="deep" reverse items={['Stylish', 'Durable', 'Functional', 'Made for business']} />
      </div>
      <section>
        <h2>Spacescape showcase</h2>
        <div className="panels">{['cabin', 's-cafe', 'lounge', 'restaurant', 'courtyard'].map((n) => <div key={n} tabIndex={0} style={{ backgroundImage: `url(/images/${n}.jpg)` }} />)}</div>
      </section>
      <SeatPlanner />
      <section><h2>What buyers say</h2><div className="grid three">{reviews.map(([q, who]) => <blockquote className="product" key={who}><p>{q}</p><small>{who}</small></blockquote>)}</div></section>
      <section>
        <h2>How bulk ordering works</h2>
        <ol className="grid four steps">
          <li><h3>Build your list</h3><p>Add products and quantities to your quote list.</p></li>
          <li><h3>Get a quotation</h3><p>We confirm price, GST, freight and lead time.</p></li>
          <li><h3>Approve samples</h3><p>Check finish and colour before production or dispatch.</p></li>
          <li><h3>Receive delivery</h3><p>Goods are dispatched on the agreed schedule.</p></li>
        </ol>
      </section>
      <section className="cta"><h2>Furnishing a new space?</h2><p>Send us your list and city. We will reply with a quotation.</p><Link className="btn gold" href="/contact">Talk to our team</Link></section>
    </>
  );
}
