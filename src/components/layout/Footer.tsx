import Link from 'next/link';
import { donationUrl } from '@/lib/donations';
import { ContactLinks } from './ContactLinks';
import type { Website } from '@/lib/cms/model';
export function Footer({ website }: { website: Website }) {
  const p = website.pages;
  return <footer id="contact" className="site-footer" aria-label="Website footer"><div className="page-container">
    <div className="footer-columns">
      <div><h2 className="footer-heading">{website.organizationName}</h2><p>{website.footerStatus}</p>{p.ein && <p>EIN: {p.ein}</p>}{p.cac && <p>CAC: {p.cac}</p>}{p.address && <p className="plain-copy">{p.address}</p>}<p>{website.footerLocation}</p></div>
      <nav aria-label="Footer navigation"><h2 className="footer-heading">Explore</h2><Link href="/our-work">Our Work</Link><Link href="/get-involved">Get Involved</Link><Link href="/contact">Contact</Link><a href={donationUrl}>{website.navDonate}</a></nav>
      <div><h2 className="footer-heading">Contact</h2><ContactLinks website={website} />{p.whatsapp && <a href={`https://wa.me/${p.whatsapp.slice(1)}`}>WhatsApp: {p.whatsapp}</a>}</div>
      {(p.privacy?.trim() || p.safeguarding?.trim()) && <nav aria-label="Policies"><h2 className="footer-heading">Policies</h2>{p.privacy?.trim() && <Link href="/privacy">Privacy policy</Link>}{p.safeguarding?.trim() && <Link href="/safeguarding">Safeguarding statement</Link>}</nav>}
    </div>
  </div></footer>;
}
