# Editing the MamaMeds website

Open [MamaMeds Studio](https://mamamedsng.sanity.studio/) and sign in with your own Sanity account. Choose **Website Content**.

1. **Edit:** choose the relevant tab and update the text or images. Changes save as a draft.
2. **Preview:** open Presentation to see your draft. If it hasn't refreshed, use **Refresh preview** in the website's draft banner.
3. **Publish:** return to Website Content and click **Publish**. The website updates shortly afterwards. Preview changes are not public until you publish.

## Add gallery photos yourself

1. Open **Tobi’s story & gallery** → **Gallery — photos and videos**.
2. Choose **Add item → Gallery photo** and upload a photo from your device.
3. Fill in the image description (alt text), for example “MamaMeds volunteers supporting women at our outreach.” This is read aloud by screen readers; it isn’t shown on the page. The gallery has no captions.
4. Add more photos in the same way. Drag the items to arrange photos and videos together in one grid.
5. Preview, then Publish. You do not need Cloudinary or a developer for photos.

Use clear original photos. The site creates responsive image sizes and loads gallery photos as needed. Gallery tiles are cropped to the same shape so the grid stays tidy; clicking a tile opens the full, uncropped photo.

## Other images and video

- **Hero:** replace or remove the optional hero photo.
- **Our work:** upload an optional photo for each of the three cards.
- **Founder:** replace your portrait and edit biography paragraphs.
- **Gallery videos:** upload the video to Cloudinary, then add a video item and paste the **preview** link (small, plays silently in the grid), the **full-size** link (opens with sound when clicked) and the poster image link. Give it a short title, used only by screen readers, such as “Our second outreach”. Ask the developer for the links if you’re unsure which Cloudinary settings to use.
- **Tobi’s story:** the “In her words” label and intro line are text fields in the same tab; the video works like a gallery video, and its title (“Tobi’s story”) is shown under it.
- **Site settings:** update email, social links, search/share title, description, and sharing image. Social apps may take time to refresh an old preview.

Required fields show a message if anything needs fixing. Layout, colors, page order, and navigation destinations are maintained in code. If anything looks wrong, leave it as a draft and contact the developer before publishing.

## New pages and controls (December update)

The website now has Home, Our Work, Get Involved, Jobs, and Contact pages. Your existing copy and media remain in Website Content. Founder, About, Impact, and Gallery content now appears on Our Work; Tobi stays on Home.

- **Pages and visibility → Show or hide sections:** turn a section off to hide it and its section-menu links. Turn Banner off after the outreach to remove the dated promotion and registration navigation. `/register` remains available for printed links.
- **Home results:** add numbers and clearly label future targets. Leave empty to reuse your existing roadmap. **How we reach a mother** appears only after all three steps are supplied and published. Review its proposed wording before publishing.
- **Partner options:** add up to three sponsor options. Amounts and the sponsor brief are optional. No placeholder amounts are displayed.
- **Gallery:** each uploaded photo now has an optional caption beneath it. Alt text is still required for accessibility and should describe the image.
- **Open Roles:** create a role, fill title, location, employment type, description and application link, switch Open on, then Publish. Close a role by switching Open off and publishing. When no roles are open, Jobs disappears from the menu and the Jobs page shows a short message. Applications go to the external link; the site stores none.
- **Legal details:** add only confirmed EIN, CAC and address. Privacy and safeguarding pages and footer links appear when their text is published. Plain paragraphs are supported, not HTML.
- **Contact:** the existing email/social settings remain authoritative. Optional WhatsApp must use international format such as `+234...` without spaces. Enquiries use direct links, not a contact form.
- **Preview:** choose the relevant page in Presentation, review, then Publish. Review ALL changes in an existing draft before publishing; a draft may contain earlier edits as well as new fields.

Donations go directly to the approved Zeffy campaign. No payment details are stored in Sanity.
