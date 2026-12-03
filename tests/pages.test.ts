import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { defaultWebsite } from '../src/lib/cms/defaults';
import { expansionSchema, jobSchema, involvedLinks, workLinks, legacyDestinations } from '../src/lib/cms/expansion';
import { websiteSchema } from '../src/lib/cms/model';
import { isWebsiteEvent } from '../src/lib/cms/webhook';
import { missingPageFields } from '../src/lib/cms/page-migration';
import { LandingPage } from '../src/components/sections/LandingPage';
import { Jobs } from '../src/components/sections/Jobs';

test('old CMS documents render without new fields and new unapproved copy stays hidden', () => {
  const { pages: unused, ...old } = defaultWebsite; void unused;
  const website = websiteSchema.parse({ ...old, heroPhoto: null });
  assert.deepEqual(website.pages.process, []);
  const html = renderToStaticMarkup(createElement(LandingPage, { website }));
  assert(!html.includes('How we reach a mother'));
  assert(!html.includes('founder-section'));
  assert(!html.includes('gallery-section'));
  assert(html.includes('End of 2026 target'));
});
test('section switches remove content and menu destinations', () => {
  const pages = expansionSchema.parse({ visibility: { about: false, founder: false, jobs: false, hero: false } });
  assert(!workLinks(pages).some(x => /about|founder/.test(x.href)));
  assert.equal(involvedLinks().length, 3);
  assert(!renderToStaticMarkup(createElement(LandingPage, { website: { ...defaultWebsite, pages } })).includes('hero-copy'));
});
test('jobs require safe links and menu remains available without open roles', () => {
  const role = { _id: 'role', _createdAt: '2026-12-03', title: 'Coordinator', location: 'Lagos', type: 'Part-time', description: 'Support outreach', open: true, applyUrl: 'https://example.org/apply' };
  assert(jobSchema.safeParse(role).success);
  assert(!jobSchema.safeParse({ ...role, applyUrl: 'javascript:alert(1)' }).success);
  assert.deepEqual(involvedLinks().map(x => x.label), ['Volunteer', 'Donate', 'Apply for a job']);
  assert.equal(involvedLinks()[2].href, '/get-involved#jobs');
  const html = renderToStaticMarkup(createElement(Jobs, { jobs: [], linkedin: defaultWebsite.linkedinUrl }));
  assert(html.includes('no open roles'));
});
test('publishing, closing and deleting jobs invalidate site cache but draft events do not', () => {
  assert(isWebsiteEvent({ _id: 'role1', _type: 'job' }));
  assert(!isWebsiteEvent({ _id: 'drafts.role1', _type: 'job' }));
  assert(!isWebsiteEvent({ _id: 'versions.release.role1', _type: 'job' }));
});
test('migration adds only missing fields and never replaces editor arrays', () => {
  assert.deepEqual(Object.keys(missingPageFields({})), ['pages.process', 'pages.sponsors']);
  const doc = { pages: { process: [], sponsors: [{ title: 'Kasite’s wording' }] } };
  assert.deepEqual(missingPageFields(doc), {});
  assert.equal(doc.pages.sponsors[0].title, 'Kasite’s wording');
});
test('photo captions are optional and legacy links retain their destinations', () => {
  const photo = defaultWebsite.gallery.find(item => item.kind === 'photo'); assert(photo);
  const result = websiteSchema.parse({ ...defaultWebsite, gallery: [{ ...photo, caption: 'Our outreach team' }] });
  assert(result.gallery[0].kind === 'photo'); assert.equal(result.gallery[0].caption, 'Our outreach team');
  assert.equal(legacyDestinations.founder, '/our-work#founder');
});

test('Studio validation rejects content that would break the website', async () => {
  const { validatePages, validateRole } = await import('../src/lib/cms/expansion');
  assert.equal(validatePages(undefined), true);
  assert.notEqual(validatePages({ kit: 'x'.repeat(5001) }), true);
  assert.notEqual(validatePages({ process: [{ title: 'One', body: 'Incomplete process' }] }), true);
  const seo = { page: 'work', title: 'Work', description: 'Our work' };
  assert.notEqual(validatePages({ seo: [seo, seo] }), true);
  const role = { title: 'Coordinator', location: 'Lagos', type: 'Part-time', description: 'x'.repeat(6000), applyUrl: 'https://example.org/apply', open: true };
  assert.equal(validateRole(role), true);
  assert.notEqual(validateRole({ ...role, description: 'x'.repeat(15001) }), true);
  assert.notEqual(validateRole({ ...role, applyUrl: 'javascript:alert(1)' }), true);
});

test('job listing removes closed roles and orders published records newest first', async () => {
  const { parse, evaluate } = await import('groq-js');
  const { jobsQuery } = await import('../src/lib/cms/query');
  const dataset = [
    { _id: 'older', _type: 'job', _createdAt: '2026-11-01', open: true },
    { _id: 'closed', _type: 'job', _createdAt: '2026-12-03', open: false },
    { _id: 'newer', _type: 'job', _createdAt: '2026-12-02', open: true },
  ];
  const rows = await (await evaluate(parse(jobsQuery), { dataset })).get();
  assert.deepEqual(rows.map((row: {_id: string}) => row._id), ['newer', 'older']);
});

test('governance defaults supply approved copy without overwriting later edits', async () => {
  const { decemberCopy, decemberCompatibility } = await import('../src/lib/cms/december-update');
  const pages = expansionSchema.parse({});
  assert.equal(pages.governance, decemberCopy.governance);
  assert.equal(pages.consent, decemberCopy.consent);
  assert(workLinks(pages).some(x => x.href === '/our-work#governance'));
  assert.equal(expansionSchema.parse({ governance: 'Updated by Kasite' }).governance, 'Updated by Kasite');
  assert.equal(decemberCompatibility({ email: 'mamamedsng@gmail.com' }).email, 'info@mamamedsng.com');
  assert.equal(decemberCompatibility({ email: 'new@mamamedsng.com', footerStatus: 'New status' }).footerStatus, 'New status');
});

test('compact footer keeps contact and only published policy destinations', async () => {
  const { Footer } = await import('../src/components/layout/Footer');
  let html = renderToStaticMarkup(createElement(Footer, { website: defaultWebsite }));
  assert(html.includes('mailto:info@mamamedsng.com'));
  assert(!html.includes('Explore'));
  assert(!html.includes('Nigeria / United States'));
  assert(!html.includes('href="/privacy"'));
  const website = { ...defaultWebsite, pages: { ...defaultWebsite.pages, privacy: 'Privacy text', safeguarding: 'Safeguarding text' } };
  html = renderToStaticMarkup(createElement(Footer, { website }));
  assert(html.includes('href="/privacy"'));
  assert(html.includes('href="/safeguarding"'));
});
