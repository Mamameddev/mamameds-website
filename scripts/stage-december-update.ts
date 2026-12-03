/** Targeted draft-only update. Never publishes or changes unrelated draft fields. */
import { loadEnvConfig } from '@next/env';
import { createClient } from '@sanity/client';
import { decemberCopy } from '../src/lib/cms/december-update';
loadEnvConfig(process.cwd());
const { SANITY_PROJECT_ID: projectId, SANITY_DATASET: dataset, SANITY_IMPORT_TOKEN: token } = process.env;
if (!projectId || !dataset || !token) throw new Error('Local import credentials are required.');
const client = createClient({ projectId, dataset, token, apiVersion: '2026-02-01', perspective: 'raw', useCdn: false });
async function main() {
  const docs = await client.fetch<Array<{ _id: string; _rev: string; _type: string; pages?: Record<string, unknown>; [key: string]: unknown }>>('*[_id in ["websiteContent", "drafts.websiteContent"]]');
  const draft = docs.find(d => d._id === 'drafts.websiteContent');
  const base = draft ?? docs.find(d => d._id === 'websiteContent');
  if (!base) throw new Error('Website document not found.');
  const changes = { email: decemberCopy.email, footerStatus: decemberCopy.footerStatus, 'pages.governance': decemberCopy.governance, 'pages.consent': decemberCopy.consent };
  const obsolete = ['footerLocation', 'workEyebrow', 'navAbout', 'navImpact', 'navGallery', 'navFounder', 'navInvolved', 'navContact'];
  console.log(JSON.stringify({ mode: process.argv.includes('--apply') ? 'stage draft' : 'dry run', fields: Object.keys(changes), remove: obsolete, publishedContentChanged: false }));
  if (!process.argv.includes('--apply')) return;
  if (draft) {
    await client.patch(draft._id).ifRevisionId(draft._rev).setIfMissing({ pages: { _type: 'websitePages' } }).set(changes).unset(obsolete).commit();
  } else {
    const copy = Object.fromEntries(Object.entries(base).filter(([key]) => !key.startsWith('_') && !obsolete.includes(key)));
    const revision = await client.fetch<string>('*[_id == $id][0]._rev', { id: base._id });
    if (revision !== base._rev) throw new Error('Content changed; rerun with the latest revision.');
    await client.create({ ...copy, _id: 'drafts.websiteContent', _type: 'websiteContent', email: decemberCopy.email, footerStatus: decemberCopy.footerStatus, pages: { _type: 'websitePages', ...base.pages, governance: decemberCopy.governance, consent: decemberCopy.consent } });
  }
  console.log('Approved fields staged; all unrelated edits preserved. Nothing published.');
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
