import { z } from 'zod';

const plain = z.string().trim().min(1).max(5000);
const url = z.string().url().refine(v => { const u = new URL(v); return u.protocol === 'https:' && !u.username && !u.password; }, 'Use an HTTPS URL');
export const sectionKeys = ['hero', 'results', 'process', 'testimonial', 'homeActions', 'about', 'work', 'impact', 'gallery', 'governance', 'founder', 'volunteer', 'partner', 'jobs', 'contact', 'banner'] as const;
export const expansionSchema = z.object({
  visibility: z.record(z.string(), z.boolean()).default({}),
  results: z.array(z.object({ value: plain.max(80), label: plain.max(200) })).max(6).default([]),
  process: z.array(z.object({ title: plain.max(120), body: plain })).max(3).refine(steps => steps.length === 0 || steps.length === 3, 'Add all three steps before publishing').default([]),
  governance: z.string().max(15000).optional(), consent: z.string().max(15000).optional(),
  kit: z.string().max(5000).optional(),
  sponsors: z.array(z.object({ title: plain.max(120), body: plain, amount: z.string().max(100).optional() })).max(3).default([]),
  sponsorBrief: url.optional(),
  ein: z.string().max(100).optional(), cac: z.string().max(100).optional(), address: z.string().max(1000).optional(),
  privacy: z.string().max(50000).optional(), safeguarding: z.string().max(50000).optional(),
  whatsapp: z.string().regex(/^\+[1-9]\d{6,14}$/).optional(),
  seo: z.array(z.object({ page: z.enum(['work', 'involved', 'jobs', 'contact', 'privacy', 'safeguarding']), title: plain.max(100), description: plain.max(300) })).max(6).refine(rows => new Set(rows.map(row => row.page)).size === rows.length, 'Only one SEO entry per page').default([]),
}).prefault({});
export const jobSchema = z.object({ _id: plain, _createdAt: z.string(), title: plain.max(150), location: plain.max(150), type: plain.max(100), description: z.string().trim().min(1).max(15000), applyUrl: url, open: z.boolean() });
export type Job = z.infer<typeof jobSchema>;
export type Expansion = z.infer<typeof expansionSchema>;
export const visible = (pages: Expansion, key: typeof sectionKeys[number]) => pages.visibility[key] !== false;
export function workLinks(p: Expansion) {
  return [visible(p, 'about') && { label: 'About', href: '/our-work#about' }, visible(p, 'impact') && { label: 'Impact', href: '/our-work#impact' }, visible(p, 'gallery') && { label: 'Gallery', href: '/our-work#gallery' }, visible(p, 'governance') && (p.governance?.trim() || p.consent?.trim()) && { label: 'Governance and Consent', href: '/our-work#governance' }, visible(p, 'founder') && { label: 'Our Founder', href: '/our-work#founder' }].filter((v): v is { label: string; href: string } => !!v);
}
export function involvedLinks(p: Expansion, hasJobs: boolean) {
  return [visible(p, 'volunteer') && { label: 'Volunteer', href: '/get-involved#volunteer' }, visible(p, 'partner') && p.sponsors.length > 0 && { label: 'Partner With Us', href: '/get-involved#partner' }, visible(p, 'jobs') && hasJobs && { label: 'Jobs', href: '/jobs' }].filter((v): v is { label: string; href: string } => !!v);
}
export const legacyDestinations: Record<string, string> = { about: '/our-work#about', 'our-work': '/our-work', impact: '/our-work#impact', gallery: '/our-work#gallery', founder: '/our-work#founder', volunteer: '/get-involved#volunteer', 'get-involved': '/get-involved', donate: '/get-involved#donate', contact: '/contact' };

export function validatePages(value: unknown): true | string {
  const result = expansionSchema.safeParse(value);
  return result.success ? true : result.error.issues.map(issue => `${issue.path.join('.')}: ${issue.message}`).join('; ');
}
export function validateRole(value: unknown): true | string {
  const result = jobSchema.omit({ _id: true, _createdAt: true }).safeParse(value);
  return result.success ? true : result.error.issues.map(issue => `${issue.path.join('.')}: ${issue.message}`).join('; ');
}
