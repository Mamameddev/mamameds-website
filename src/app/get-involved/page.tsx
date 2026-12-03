import Link from 'next/link';
import { Heart, Users, BriefcaseBusiness } from 'lucide-react';
import { getWebsite, getJobs } from '@/lib/cms/read';
import { involvedLinks, visible } from '@/lib/cms/expansion';
import { donationUrl } from '@/lib/donations';
import { PageShell, PageIntro } from '@/components/layout/PageShell';
import { pageMetadata } from '@/lib/page-metadata';
export const generateMetadata = () => pageMetadata('involved', '/get-involved', 'Get Involved');
export default async function GetInvolved() {
  const [data, jobs] = await Promise.all([getWebsite(), getJobs()]);
  const { website } = data;
  const hasJobs = visible(website.pages, 'jobs') && jobs.length > 0;
  return <PageShell {...data}>
    <PageIntro title="Get Involved" intro="Give your time, support our work, or join our team." links={involvedLinks()} />
    <div className="page-container section-space involvement-grid involvement-options">
      <section id="volunteer" className="involvement-card" aria-labelledby="volunteer-title">
        <Users size={28} aria-hidden="true" /><h2 id="volunteer-title">{website.volunteerTitle}</h2>
        <p>{website.volunteerBody}</p>
        {visible(website.pages, 'volunteer') && website.volunteerFormUrl ? <a className="primary-link" href={website.volunteerFormUrl}>{website.volunteerButton}</a> : <p>Volunteer applications are currently closed.</p>}
      </section>
      <section id="donate" className="involvement-card" aria-labelledby="donate-title">
        <Heart size={28} aria-hidden="true" /><h2 id="donate-title">{website.donateTitle}</h2>
        <p>{website.donateBody}</p><p className="giving-status">{website.donateStatus}</p>
        <a className="primary-link" href={donationUrl}>{website.navDonate}</a>
      </section>
      <section id="jobs" className="involvement-card" aria-labelledby="jobs-title">
        <BriefcaseBusiness size={28} aria-hidden="true" /><h2 id="jobs-title">Apply for a job</h2>
        <p>{hasJobs ? 'Explore our open roles and help deliver maternal healthcare.' : 'We have no open roles right now. Follow us on LinkedIn for new opportunities.'}</p>
        {hasJobs ? <Link className="primary-link" href="/jobs">View open roles</Link> : <a className="primary-link" href={website.linkedinUrl}>Follow on LinkedIn</a>}
      </section>
    </div>
  </PageShell>;
}
