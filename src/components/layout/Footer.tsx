import Link from 'next/link';
import type { Website } from '@/lib/cms/model';
export function Footer({ website }: { website: Website }) {
  const p = website.pages;
  return <footer id="contact" className="site-footer compact-footer" aria-label="Website footer"><div className="page-container">
    <p>{website.footerStatus}</p>
    <nav className="footer-inline" aria-label="Contact and social links">
      <a href={`mailto:${website.email}`}>{website.email}</a><span aria-hidden="true">·</span>
      <a href={website.instagramUrl}>Instagram</a><span aria-hidden="true">·</span>
      <a href={website.linkedinUrl}>LinkedIn</a>
    </nav>
    {(p.privacy?.trim() || p.safeguarding?.trim()) && <nav className="footer-inline" aria-label="Policies">
      {p.privacy?.trim() && <Link href="/privacy">Privacy</Link>}
      {p.privacy?.trim() && p.safeguarding?.trim() && <span aria-hidden="true">·</span>}
      {p.safeguarding?.trim() && <Link href="/safeguarding">Safeguarding</Link>}
    </nav>}
  </div></footer>;
}
