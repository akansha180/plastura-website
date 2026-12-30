import Link from 'next/link';
import './globals.css';
import { QuoteProvider } from '@/components/Quote';
import Header from '@/components/Header';
import { categories, site } from '@/lib/data';

export const metadata = {
  title: { default: 'Plastura | Bulk furniture supplier in India', template: '%s | Plastura' },
  description: 'Stylish, durable and functional furniture for offices, restaurants, cafés, schools and institutions, plus plastic chairs in bulk.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <QuoteProvider>
          <div className="topbar">Bulk and business orders across India. Call {site.phone}</div>
          <Header />
          <main>{children}</main>
          <footer>
            <div><img className="flogo" src="/images/logo.png" alt="Plastura" /><p>Furniture for workplaces, dining spaces and institutions.</p></div>
            <div>{categories.map((c) => <Link key={c.slug} href={`/categories/${c.slug}`}>{c.name}</Link>)}</div>
            <div><p>{site.phone}</p><p>{site.email}</p><p>{site.address}</p></div>
          </footer>
        </QuoteProvider>
      </body>
    </html>
  );
}
