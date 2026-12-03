# Multi-page release

## Content preservation

No live Sanity writes are performed by the code release. Existing content remains authoritative. The optional `pages` object has backward-compatible defaults; new unapproved process, sponsor and legal copy stays hidden until provided. Existing drafts are neither discarded nor published.

`npm run cms:stage-pages` is a dry run. `npm run cms:stage-pages -- --apply` stages only missing mockup process and sponsor fields in `drafts.websiteContent`. It preserves existing arrays (including deliberately empty arrays), revision-guards existing draft patches, and refuses to overwrite a concurrently created draft. When starting a draft from published content it rechecks the source revision. It never publishes. Coordinate with Kasite before applying and review her other draft changes together. Do not run the old October migration for this release.

## Rollout (only after a deployment request)

1. Export the dataset using the existing recovery instructions; keep exports private and outside source control.
2. Deploy the compatible website and Studio builds. Existing content works before new fields are filled.
3. Update the Sanity webhook **filter** to:
   `(_type == "websiteContent" && _id == "websiteContent") || (_type == "job" && !(_id in path("drafts.**")) && !(_id in path("versions.**")))`
   Keep the existing URL, secret, and `_id`/`_type` projection. Enable create, update and delete events. On delete ensure the projection supplies the deleted document identity (`coalesce(after()._id, before()._id)` and equivalent `_type` if using explicit delta projections).
4. Website and job updates invalidate the shared cache tag. A 60-second stale-while-revalidate backup remains; refresh after background revalidation finishes. Published queries use the published perspective; previews bypass the shared cache. Invalid CMS responses throw instead of replacing good cached data.
5. Stage missing copy only after coordination, review in Presentation, then let Kasite publish. Add confirmed legal/policy and sponsor details herself. No invented credentials, policy text or consent claims are seeded.
6. Confirm all new pages, existing `/register`, direct Zeffy links, old homepage hash forwards, mobile navigation and social metadata. Confirm zero drafts are exposed publicly. Test role publication/closure and gallery captions with Kasite; do not create synthetic public jobs on production.

`/partner` redirects to `/get-involved#partner` when sponsor content is visible, or `/get-involved` otherwise. Empty policy pages return 404 and are omitted from the sitemap and footer. Closed roles are excluded from public queries. Jobs remains reachable with its empty state even when hidden from navigation.

## Local verification

Run lint, typecheck, `node --import tsx --test tests/*.test.ts`, `npm run cms:build`, and `NEXT_PUBLIC_SITE_URL=https://mamamedsng.com npm run build`. The Node test invocation avoids tsx CLI's local IPC server in restricted environments. `--webpack` is available for build diagnosis if the sandbox blocks Turbopack worker ports; do not change the deployment build command to conceal an environment issue.

## Verification record

Lint, TypeScript, 29 regression tests and Studio build passed. Production Webpack build passed. The default Turbopack build remains blocked locally by `Operation not permitted` when its CSS worker binds a port, including an escalated attempt. No deployment configuration was changed.

Direct-loopback HTTP checks verified Home, Our Work, Get Involved, Jobs, Contact, Register and sitemap return 200 with the correct canonical URLs; empty policy pages return 404. Home no longer contains the founder section. Donation links use Zeffy, and registration has no server-rendered iframe before client activation.

Browser visual/accessibility inspection is incomplete: the browser access host was unavailable, and native Chrome exposed no page content or usable screenshot after navigation. The five requested viewport checks, interactive keyboard/menu checks, and live Studio publish/close flows still need verification before rollout. Existing live documents and drafts were not changed.

Local production preview: http://127.0.0.1:3015 (use direct loopback; the environment's localhost proxy served stale content during verification).

Follow-up verification: Studio and website now share validation for new page content and roles. Regression tests cover length limits, complete process steps, duplicate SEO entries, safe application links, and newest-first open-role querying. The staging dry run reported only `pages.process` and `pages.sponsors` missing; no data was written.

Navigation follow-up: internal page links, section quick-jumps and banner/footer actions use Next.js Link with default prefetching. Legacy homepage hashes use router.replace rather than reloading the document. External donation/form/email links remain native anchors. Header and footer menus have no underlines, with keyboard focus outlines and active-page aria-current retained. A source-level regression check rejects new plain internal page anchors. Browser interaction verification is still pending browser access.
