/** Dry run by default. --apply stages missing fields in a draft; never publishes. */
import { loadEnvConfig } from '@next/env';
import { createClient } from '@sanity/client';
import { missingPageFields } from '../src/lib/cms/page-migration';
loadEnvConfig(process.cwd());
const { SANITY_PROJECT_ID: projectId, SANITY_DATASET: dataset, SANITY_IMPORT_TOKEN: token } = process.env;
if (!projectId || !dataset || !token) throw new Error('Set the local-only import token and project/dataset first.');
const client = createClient({ projectId, dataset, token, apiVersion: '2026-02-01', perspective: 'raw', useCdn: false });
async function main() {
  const docs = await client.fetch<Array<{ _id: string; _rev: string; _type: string; pages?: Record<string, unknown>; [key: string]: unknown }>>('*[_id in ["websiteContent", "drafts.websiteContent"]]');
  const draft = docs.find(d => d._id === 'drafts.websiteContent');
  const base = draft ?? docs.find(d => d._id === 'websiteContent');
  if (!base) throw new Error('Website Content must exist before staging changes.');
  const additions = missingPageFields(base);
  console.log(JSON.stringify({ mode: process.argv.includes('--apply') ? 'stage draft' : 'dry run', document: 'drafts.websiteContent', fields: Object.keys(additions), publishedContentChanged: false }, null, 2));
  if (!Object.keys(additions).length || !process.argv.includes('--apply')) return;
  if (draft) {
    await client.patch(draft._id).ifRevisionId(draft._rev).setIfMissing({ pages: { _type: 'websitePages' } }).setIfMissing(additions).commit();
  } else {
    const copy = Object.fromEntries(Object.entries(base).filter(([key]) => !key.startsWith('_')));
    const pages = { _type: 'websitePages', ...base.pages, ...Object.fromEntries(Object.entries(additions).map(([key, value]) => [key.replace('pages.', ''), value])) };
    // Recheck the source and create, never replace, the draft. No published writes.
    const revision = await client.fetch<string>('*[_id == $id][0]._rev', { id: base._id });
    if (revision !== base._rev) throw new Error('Published content changed; rerun to stage from the latest version.');
    await client.create({ ...copy, _id: 'drafts.websiteContent', _type: 'websiteContent', pages });
  }
  console.log('Draft staged. Review alongside Kasite’s existing draft changes before publishing.');
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
