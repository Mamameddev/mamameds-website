import { getJobs } from '@/lib/cms/read';
import { workLinks, involvedLinks, visible } from '@/lib/cms/expansion';
import { donationUrl } from '@/lib/donations';
import Image from 'next/image';
import Link from 'next/link';
import { Navigation } from './Navigation';
import type { Website } from '@/lib/cms/model';

export async function Header({ website, registrationPage = false }: { website: Website; registrationPage?: boolean }) {
  const jobs = await getJobs();
  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <Link href="/" aria-label="MamaMeds home" className="logo-link">
          <Image {...website.logoPhoto} alt={website.logoPhoto.alt} className="brand-logo" preload />
        </Link>
        <Navigation showRegistration={visible(website.pages, 'banner')} registrationHref={registrationPage ? '#registration-form' : '/register'} donate={{ label: website.navDonate, href: donationUrl }} links={[
          { label: 'Our Work', href: '/our-work', children: workLinks(website.pages).filter(link => link.label !== 'Gallery' || website.gallery.length > 0) },
          { label: 'Get Involved', href: '/get-involved', children: involvedLinks(website.pages, jobs.length > 0) },
        ]} />
      </div>
    </header>
  );
}
