import { getWebsite, getJobs } from '@/lib/cms/read';
import { visible } from '@/lib/cms/expansion';
import { PageShell, PageIntro } from '@/components/layout/PageShell';
import { Jobs } from '@/components/sections/Jobs';
import { pageMetadata } from '@/lib/page-metadata';
export const generateMetadata = () => pageMetadata('jobs', '/jobs', 'Open roles');
export default async function JobsPage() {
  const [data, jobs] = await Promise.all([getWebsite(), getJobs()]);
  return <PageShell {...data}><PageIntro title="Open roles" /><section className="page-container section-space"><Jobs headingLevel={2} jobs={visible(data.website.pages, 'jobs') ? jobs : []} linkedin={data.website.linkedinUrl} /></section></PageShell>;
}
