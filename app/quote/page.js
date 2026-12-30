'use client';
import Link from 'next/link';
import { useQuote } from '@/components/Quote';
import Banner from '@/components/Banner';
import EnquiryForm from '@/components/EnquiryForm';

export default function Quote() {
  const { items, setQty, remove } = useQuote();
  return (
    <>
    <Banner img="/images/bluecafe.jpg" title="Your quote list" />
    <section className="split">
      <div>
        
        {!items.length && <p>Your list is empty. <Link href="/products"><u>Browse products</u></Link> to add some.</p>}
        {items.map((i) => (
          <div key={i.id} className="row item">
            <strong>{i.name}</strong>
            <input type="number" min={i.moq} value={i.qty} aria-label={`Quantity of ${i.name}`} onChange={(e) => setQty(i.id, e.target.value)} onBlur={() => setQty(i.id, Math.max(i.moq, Number(i.qty)))} />
            <button className="btn line small" onClick={() => remove(i.id)}>Remove</button>
          </div>
        ))}
      </div>
      <EnquiryForm lines={items.map((i) => `${i.name} x ${Math.max(i.moq, Number(i.qty))}`)} />
    </section>
    </>
  );
}
