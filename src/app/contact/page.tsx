import Link from 'next/link';
import { getWebsite } from '@/lib/cms/read';
import { visible } from '@/lib/cms/expansion';
import { PageShell, PageIntro } from '@/components/layout/PageShell';
import { ContactLinks } from '@/components/layout/ContactLinks';
import { pageMetadata } from '@/lib/page-metadata';
export const generateMetadata = () => pageMetadata('contact', '/contact', 'Contact');
export default async function Contact() {
  const data = await getWebsite(); const { website } = data;
  return <PageShell {...data}><PageIntro title="Contact us" />{visible(website.pages, 'contact') && <section className="page-container section-space contact-page"><p className="section-intro">{website.contactBody}</p><ContactLinks website={website} />{website.pages.whatsapp && <p><a className="text-link" href={`https://wa.me/${website.pages.whatsapp.slice(1)}`}>WhatsApp: {website.pages.whatsapp}</a></p>}<div className="section-actions"><Link className="text-link" href="/get-involved">Get involved</Link></div></section>}</PageShell>;
}
