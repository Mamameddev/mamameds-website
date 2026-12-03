import { decemberCompatibility } from './december-update';
import { jobSchema } from './expansion';
import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { draftMode } from 'next/headers';
import { cmsEnabled, getSanityClient } from './client';
import { copyFields } from './copy';
import { defaultWebsite } from './defaults';
import { websiteSchema, WEBSITE_TAG } from './model';
import { websiteQuery, jobsQuery } from './query';

async function fetchWebsite(preview: boolean) {
  const result = await getSanityClient(preview).fetch<Record<string, unknown> | null>(websiteQuery, {}, { cache: 'no-store' });
  // Throw on missing/invalid documents. Never replace good cached content with a fallback on failure.
  if (!result) return websiteSchema.parse(result);
  // Copy fields added in a code release may not exist in the CMS yet; use their approved defaults until edited.
  const added = Object.fromEntries(Object.keys(copyFields).filter(key => result[key] === undefined).map(key => [key, defaultWebsite[key as keyof typeof copyFields]]));
  return websiteSchema.parse(decemberCompatibility({ ...result, ...added }));
}

export const getWebsite = cache(async () => {
  if (!cmsEnabled()) return { website: defaultWebsite, preview: false };
  const preview = (await draftMode()).isEnabled;
  if (preview) return { website: await fetchWebsite(true), preview: true };
  // Cache the validated result, not the raw response. Next retains the last good value if background refresh fails.
  const readPublished = unstable_cache(() => fetchWebsite(false),
    ['website-v4-december', process.env.SANITY_PROJECT_ID!, process.env.SANITY_DATASET!],
    { tags: [WEBSITE_TAG], revalidate: 60 });
  return { website: await readPublished(), preview: false };
});

export const getJobs = cache(async () => {
  if (!cmsEnabled()) return [];
  const preview = (await draftMode()).isEnabled;
  const fetchJobs = async () => {
    const rows = await getSanityClient(preview).fetch<unknown[]>(jobsQuery, {}, { cache: 'no-store' });
    return rows.map(row => jobSchema.parse(row));
  };
  return preview ? fetchJobs() : unstable_cache(fetchJobs, ['jobs-v1', process.env.SANITY_PROJECT_ID!, process.env.SANITY_DATASET!], { tags: [WEBSITE_TAG], revalidate: 60 })();
});
