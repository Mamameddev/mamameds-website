/** New mockup copy is staged in a draft only, never published automatically. */
export const proposedPageFields = {
  process: [
    { _key: 'find', _type: 'step', title: 'A health worker finds her', body: 'Community health workers and birth attendants register pregnant women and check for risks.' },
    { _key: 'review', _type: 'step', title: 'A doctor reviews her case', body: 'A supervising doctor approves her care plan before any medicine is given.' },
    { _key: 'dispense', _type: 'step', title: 'A pharmacy dispenses safely', body: 'Partner pharmacies dispense medicine, and the health worker follows up through birth.' },
  ],
  sponsors: [
    { _key: 'outreach', _type: 'sponsor', title: 'Outreach sponsor', body: 'Fund one community outreach. Receive a report on mothers served.' },
    { _key: 'pilot', _type: 'sponsor', title: 'Pilot site sponsor', body: 'Fund one site in our 2027 pilot. Receive baseline and results reporting.' },
    { _key: 'founding', _type: 'sponsor', title: 'Founding partner', body: 'Multi-year support for our team and measurement, recognised as a founding supporter.' },
  ],
};
export function missingPageFields(document: { pages?: Record<string, unknown> }) {
  return Object.fromEntries(Object.entries(proposedPageFields).filter(([key]) => document.pages?.[key] === undefined).map(([key, value]) => [`pages.${key}`, value]));
}
