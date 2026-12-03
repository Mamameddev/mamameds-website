import type { Metadata } from 'next';
import { getWebsite } from './cms/read';
import { site } from './site';
export async function pageMetadata(page: 'work' | 'involved' | 'jobs' | 'contact' | 'privacy' | 'safeguarding', path: string, label: string): Promise<Metadata> {
  const { website, preview } = await getWebsite();
  const custom = website.pages.seo.find(value => value.page === page);
  const title = custom?.title || `${label} | ${website.name}`;
  const description = custom?.description || website.seoDescription;
  return { title, description, alternates: { canonical: path }, robots: { index: !preview, follow: !preview }, openGraph: { type: 'website', title, description, url: `${site.url}${path}`, images: [{ url: website.socialPhoto.src, width: website.socialPhoto.width, height: website.socialPhoto.height, alt: website.socialPhoto.alt }] }, twitter: { card: 'summary_large_image', title, description, images: [website.socialPhoto.src] } };
}
