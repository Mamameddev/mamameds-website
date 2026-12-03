import Link from 'next/link';
import { Header } from './Header';
import { Footer } from './Footer';
import { PreviewBar } from './PreviewBar';
import { VisualEditing } from 'next-sanity/visual-editing';
import type { Website } from '@/lib/cms/model';
import { visible } from '@/lib/cms/expansion';
export function PageShell({ website, preview, children }: { website: Website; preview: boolean; children: React.ReactNode }) {
  return <>{preview && <><PreviewBar /><VisualEditing /></>}<Header website={website} />
    <main id="main-content" tabIndex={-1}>
      {visible(website.pages, 'banner') && <aside className="registration-banner" aria-label="Upcoming outreach"><div className="page-container"><p>Pregnant? Register for free antenatal medicine on 29 December</p><Link className="primary-link" href="/register">Register now</Link></div></aside>}
      {children}
    </main><Footer website={website} /></>;
}
export function PageIntro({ title, intro, links = [] }: { title: string; intro?: string; links?: { label: string; href: string }[] }) {
  return <div className="page-container page-intro"><h1>{title}</h1>{intro && <p className="section-intro">{intro}</p>}{links.length > 0 && <nav className="jump-links" aria-label={`${title} sections`}>{links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>}</div>;
}
