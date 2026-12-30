'use client';
import { site } from '@/lib/data';

export default function EnquiryForm({ lines = [] }) {
  function send(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = [...f.entries()].map(([k, v]) => `${k}: ${v}`).concat(lines).join('\n');
    if (e.nativeEvent.submitter.value === 'email')
      window.location.href = `mailto:${site.email}?subject=Bulk enquiry&body=${encodeURIComponent(text)}`;
    else window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  }
  return (
    <form className="form" onSubmit={send}>
      <label>Name<input name="Name" required /></label>
      <label>Company or institution<input name="Company" required /></label>
      <label>Phone<input name="Phone" type="tel" required /></label>
      <label>City<input name="City" required /></label>
      <label>Requirement<textarea name="Requirement" rows="4" /></label>
      <div className="row">
        <button className="btn" value="whatsapp">Send on WhatsApp</button>
        <button className="btn line" value="email">Send by email</button>
      </div>
    </form>
  );
}
