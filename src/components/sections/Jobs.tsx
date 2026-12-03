import type { Job } from '@/lib/cms/expansion';
export function Jobs({ jobs, linkedin, headingLevel = 3 }: { jobs: Job[]; linkedin: string; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return jobs.length ? <div className="jobs-list">{jobs.map(job => <article className="job-card" key={job._id}><Heading>{job.title}</Heading><p className="job-meta">{job.location} · {job.type}</p><p className="plain-copy">{job.description}</p><a className="primary-link" href={job.applyUrl}>Apply</a></article>)}</div> : <p>We have no open roles right now. <a className="text-link" href={linkedin}>Follow us on LinkedIn</a> for new opportunities.</p>;
}
