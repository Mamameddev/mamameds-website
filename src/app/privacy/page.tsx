import { notFound } from 'next/navigation';
import { getWebsite } from '@/lib/cms/read';
import { PageShell, PageIntro } from '@/components/layout/PageShell';
import { pageMetadata } from '@/lib/page-metadata';
export const generateMetadata = () => pageMetadata('privacy', '/privacy', 'Privacy policy');
export default async function Policy() {
  const data = await getWebsite(); const text = data.website.pages.privacy;
  if (!text?.trim()) notFound();
  return <PageShell {...data}><PageIntro title="Privacy policy" /><article className="page-container policy-copy section-space">{text.split(/\n\s*\n/).map((paragraph, i) => <p className="plain-copy" key={i}>{paragraph}</p>)}</article></PageShell>;
}
