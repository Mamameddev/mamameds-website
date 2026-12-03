/** Founder-approved copy for the December layout update. */
export const decemberCopy = {
  governance: 'MamaMeds is overseen by an independent board of six directors in Nigeria, the United Kingdom and the United States, who guide our strategy, finances and accountability.',
  consent: "Every woman pictured or quoted gave written informed consent in her own language and can withdraw it at any time. We protect personal data under Nigeria's Data Protection Act 2023.",
  email: 'info@mamamedsng.com',
  footerStatus: 'Registered 501(c)(3)',
};

// Compatibility for published documents until the staged CMS changes are published.
// Subsequent editor changes remain authoritative.
export function decemberCompatibility(doc: Record<string, unknown>) {
  return {
    ...doc,
    email: doc.email === 'mamamedsng@gmail.com' || doc.email === 'kasite@mamamedsng.com' ? decemberCopy.email : doc.email,
    footerStatus: doc.footerStatus === 'MamaMeds Maternal Health Foundation is a registered 501(c)(3) nonprofit organization.' ? decemberCopy.footerStatus : doc.footerStatus,
  };
}
