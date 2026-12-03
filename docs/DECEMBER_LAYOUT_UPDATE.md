# December layout update

The Get Involved menu always contains Volunteer, Donate, and Apply for a job. The page uses three matching cards. Jobs stay visible when no roles are open. Turning off volunteer/jobs in Sanity closes applications/hides roles while retaining the cards and menu. Partner content is preserved in Sanity but hidden; /partner redirects to /get-involved.

Registration displays event details, kit contents, flyer, and one external registration button. It no longer embeds Google Forms. The header registration link jumps to the button.

The footer has short editable nonprofit status, email/social links, and policy links only when their text exists. Organization metadata fields remain intact. Removed settings: footerLocation and six unused old navigation labels. The workEyebrow field is also removed.

`node --import tsx scripts/stage-december-update.ts` previews the CMS patch; `--apply` stages only the supplied governance/consent copy, email, footer status and obsolete-field cleanup in a revision-checked draft. It never publishes. All unrelated draft content is preserved. This update has been staged locally against the configured Sanity project. Review the full draft with Kasite before publishing it.

The code provides the approved governance copy when absent and maps the known old email/status values during migration. Later editor changes remain authoritative. Sanity Studio must be deployed alongside the website when deployment is requested for the field removals to appear in the hosted dashboard.

Validation: lint, TypeScript, 31 regression tests, Studio build; Webpack production build with NEXT_PUBLIC_SITE_URL=https://mamamedsng.com. Local Turbopack cannot bind its CSS worker port in this environment. Browser host is unavailable, so five-viewport visual and interactive keyboard review remains pending.
