import { getWebsite } from '@/lib/cms/read';
import { workLinks } from '@/lib/cms/expansion';
import { PageShell, PageIntro } from '@/components/layout/PageShell';
import { LandingPage } from '@/components/sections/LandingPage';
import { pageMetadata } from '@/lib/page-metadata';
export const generateMetadata = () => pageMetadata('work', '/our-work', 'Our Work');
export default async function OurWork() {
  const data = await getWebsite(); const { website } = data; const p = website.pages;
  return <PageShell {...data}><PageIntro title="Our Work" intro="How MamaMeds reaches mothers today, our impact, and the people behind our work." links={workLinks(p).filter(link => link.label !== 'Gallery' || website.gallery.length > 0)} />
    <LandingPage website={website} page="work" />
  </PageShell>;
}
