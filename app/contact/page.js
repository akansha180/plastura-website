import Banner from '@/components/Banner';
import EnquiryForm from '@/components/EnquiryForm';
import { site } from '@/lib/data';
export const metadata = { title: 'Contact us' };
const faqs = [['Is there a minimum order?', 'Yes, it depends on the product. Each product card shows it.'], ['Can I get a sample?', 'Ask in your enquiry and we will confirm availability and charges.'], ['How do I get a price?', 'Send your quote list or requirement with your city.']];
export default function Contact() {
  const cards = [['Call us', site.phone, `tel:${site.phone.replaceAll(' ', '')}`], ['Email us', site.email, `mailto:${site.email}`], ['Visit us', site.address, '#map'], ['WhatsApp', 'Chat with sales', `https://wa.me/${site.whatsapp}`]];
  return (
    <>
      <Banner img="/images/s-office.jpg" title="Let’s furnish your space" text="Tell us what you need and where." />
      <section className="grid four lift">{cards.map(([t, v, href]) => <a key={t} href={href} className="product"><h3>{t}</h3><p>{v}</p></a>)}</section>
      <section className="split"><div className="side"><img src="/images/cabin.jpg" alt="Executive office" /><h2>Common questions</h2>{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div><EnquiryForm /></section>
      <iframe id="map" className="map" title="Map" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`} />
    </>
  );
}
