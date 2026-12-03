import type { Metadata } from 'next';
import Image from 'next/image';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PreviewBar } from '@/components/layout/PreviewBar';
import { getWebsite } from '@/lib/cms/read';
import { site } from '@/lib/site';

const title = 'Register for free antenatal medicine | MamaMeds | 29 December 2026';
const description = 'Register for free antenatal medicine on 29 December 2026 at 9am, St Nicholas Hospital, Surulere, Lagos. Only 250 places.';
const flyer = '/images/december-2026-outreach-info.webp';
const flyerAlt = 'MamaMeds free antenatal medicine outreach, 29 December 2026, St Nicholas Hospital, Surulere.';

export const metadata: Metadata = {
  title, description, alternates: { canonical: '/register' },
  openGraph: { type: 'website', title, description, url: `${site.url}/register`, images: [{ url: flyer, width: 1024, height: 1280, alt: flyerAlt }] },
  twitter: { card: 'summary_large_image', title, description, images: [flyer] },
};

export default async function RegisterPage() {
  const { website, preview } = await getWebsite();
  return <>
    {preview && <PreviewBar />}
    <Header website={website} registrationPage />
    <main id="main-content" tabIndex={-1} className="registration-page page-container">
      <section className="registration-details" aria-labelledby="registration-title">
        <h1 id="registration-title">Register for free antenatal medicine</h1>
        <p><strong>Tuesday, 29 December 2026</strong><br />9:00 am (Lagos time)</p>
        <p><strong>St Nicholas Hospital</strong><br />1 James Robertson Road, Surulere, Lagos</p>
      </section>
      <section className="registration-kit" aria-labelledby="kit-title">
        <h2 id="kit-title">What you will receive</h2>
        <p>Each MamaMeds Essential Antenatal kit includes a 3 month supply of:</p>
        <ol>
          <li>Folic acid and vitamin B12</li>
          <li>Iron</li>
          <li>Calcium</li>
          <li>Vitamin C</li>
        </ol>
        <p className="small-note">This kit does not replace hospital care</p>
      </section>
      <Image src={flyer} alt={flyerAlt} width={1024} height={1280} sizes="(min-width: 640px) 560px, 100vw" className="registration-flyer" />
      <section id="registration-form" className="registration-action" aria-label="Registration form">
        <a className="primary-link" href="https://forms.gle/qDE5EjzjBcGNjPY68">Open the registration form</a>
      </section>
    </main>
    <Footer website={website} />
  </>;
}
