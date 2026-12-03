import { getWebsite, getJobs } from '@/lib/cms/read';
import { visible, involvedLinks } from '@/lib/cms/expansion';
import { PageShell, PageIntro } from '@/components/layout/PageShell';
import { LandingPage } from '@/components/sections/LandingPage';
import { Jobs } from '@/components/sections/Jobs';
import { pageMetadata } from '@/lib/page-metadata';
export const generateMetadata = () => pageMetadata('involved', '/get-involved', 'Get Involved');
export default async function GetInvolved() {
  const [data, jobs] = await Promise.all([getWebsite(), getJobs()]); const { website } = data; const p = website.pages;
  return <PageShell {...data}><PageIntro title="Get Involved" intro="Give your time, partner with us, or join our team." links={involvedLinks(p, jobs.length > 0)} />
    <LandingPage website={website} page="involved" />
    {visible(p, 'partner') && p.sponsors.length > 0 && <section id="partner" className="page-container section-space"><h2>Partner With Us</h2><div className="work-grid">{p.sponsors.map((option, i) => <article className="work-card" key={i}><h3>{option.title}</h3><p>{option.body}</p>{option.amount && <p className="sponsor-amount">{option.amount}</p>}</article>)}</div><div className="section-actions"><a className="primary-link" href={`mailto:${website.email}?subject=MamaMeds%20partnership`}>Talk to us</a>{p.sponsorBrief && <a className="text-link" href={p.sponsorBrief}>Download sponsor brief</a>}</div></section>}
    {visible(p, 'jobs') && <section id="jobs" className="page-container section-space"><h2>Open roles</h2><Jobs jobs={jobs} linkedin={website.linkedinUrl} /></section>}
  </PageShell>;
}
