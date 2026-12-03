import { WEBSITE_ID } from './model';
export function isWebsiteEvent(body: unknown): boolean {
  if (!body || typeof body !== 'object') return false;
  const event = body as Record<string, unknown>;
  return typeof event._id === 'string' && !event._id.startsWith('drafts.') && !event._id.startsWith('versions.') && ((event._id === WEBSITE_ID && event._type === 'websiteContent') || event._type === 'job');
}
