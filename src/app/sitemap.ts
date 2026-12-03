import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { getWebsite } from '@/lib/cms/read';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { website } = await getWebsite();
  const routes = ['', '/our-work', '/get-involved', '/jobs', '/contact', '/register'];
  if (website.pages.privacy?.trim()) routes.push('/privacy');
  if (website.pages.safeguarding?.trim()) routes.push('/safeguarding');
  return routes.map(path => ({ url: `${site.url}${path}`, changeFrequency: path === '/jobs' ? 'weekly' : 'monthly', priority: path === '' ? 1 : 0.8 }));
}
