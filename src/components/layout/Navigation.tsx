'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { Heart, Menu, X, ChevronDown } from 'lucide-react';
export type NavLink = { label: string; href: string; children?: { label: string; href: string }[] };
export function Navigation({ links, donate, registrationHref = '/register', showRegistration = true }: { links: NavLink[]; donate: NavLink; registrationHref?: string; showRegistration?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const close = () => { setOpen(false); setExpanded(null); };
  return <div className="navigation" ref={root} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }} onKeyDown={e => {
    if (e.key === 'Escape') { if (expanded) { root.current?.querySelector<HTMLButtonElement>(`button[data-dropdown="${expanded}"]`)?.focus(); setExpanded(null); } else { setOpen(false); document.getElementById('menu-toggle')?.focus(); } }
  }}>
    <button id="menu-toggle" className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}<span>{open ? 'Close' : 'Menu'}</span></button>
    <nav id="main-navigation" aria-label="Main navigation" className={`nav-links${open ? ' is-open' : ''}`}>
      {links.map(({ label, href, children }, index) => <div className="nav-group" key={href}>
        <div className="nav-group-heading"><Link href={href} aria-current={pathname === href ? 'page' : undefined} onClick={close}>{label}</Link>{!!children?.length && <button type="button" data-dropdown={index} aria-label={`Show ${label} sections`} aria-expanded={expanded === String(index)} aria-controls={`nav-sub-${index}`} onClick={() => setExpanded(expanded === String(index) ? null : String(index))}><ChevronDown size={16} aria-hidden /></button>}</div>
        {!!children?.length && <div id={`nav-sub-${index}`} className="nav-submenu" hidden={expanded !== String(index)}>{children.map(child => <Link key={child.href} href={child.href} onClick={close}>{child.label}</Link>)}</div>}
      </div>)}
      {showRegistration && <Link className="nav-register" href={registrationHref} aria-current={pathname === '/register' ? 'page' : undefined} onClick={close}>Register (Dec 29)</Link>}
      <Link href="/contact" aria-current={pathname === '/contact' ? 'page' : undefined} onClick={close}>Contact</Link>
      <a href={donate.href} className="nav-donate" onClick={close}>{donate.label}<Heart size={17} aria-hidden /></a>
    </nav>
  </div>;
}
