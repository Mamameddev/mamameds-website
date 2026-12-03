import { redirect } from 'next/navigation';
import { getWebsite } from '@/lib/cms/read';
import { visible } from '@/lib/cms/expansion';
export default async function Partner() {
  const { website } = await getWebsite();
  redirect(visible(website.pages, 'partner') && website.pages.sponsors.length ? '/get-involved#partner' : '/get-involved');
}
