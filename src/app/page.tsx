import { PageShell } from '@/components/layout/PageShell';
import { LegacyLinks } from '@/components/layout/LegacyLinks';
import { LandingPage } from '@/components/sections/LandingPage';
import { getWebsite } from '@/lib/cms/read';
import { site } from '@/lib/site';

export default async function Home() {
  const { website, preview } = await getWebsite();
  const organization = {
    '@context': 'https://schema.org', '@type': 'Organization',
    name: website.organizationName, alternateName: website.name,
    description: website.seoDescription, url: site.url, logo: new URL(website.logoPhoto.src, site.url).href,
    email: website.email, sameAs: [website.instagramUrl, website.linkedinUrl],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
      <LegacyLinks />
      <PageShell website={website} preview={preview}><LandingPage website={website} /></PageShell>
    </>
  );
}
