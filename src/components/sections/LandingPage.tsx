import Link from 'next/link';
import { visible } from '@/lib/cms/expansion';
import { donationUrl } from '@/lib/donations';
import Image from 'next/image';
import { Heart, Users, Pill, BookOpen } from 'lucide-react';
import type { Website } from '@/lib/cms/model';

import { MediaGrid } from '@/components/media/Gallery';

export function LandingPage({ website, page = 'home' }: { website: Website; page?: 'home' | 'work' | 'involved' }) {
  const content = { hero: website.heroPhoto, founder: website.founderPhoto, testimonial: website.testimonial, workPhotos: website.workPhotos, volunteerFormUrl: website.volunteerFormUrl };
  const milestones = website.milestones;
  const on = (key: Parameters<typeof visible>[1]) => visible(website.pages, key);
  const work = [
    { id: 'medications', icon: Pill, title: website.medicationsTitle, text: website.medicationsBody },
    { id: 'education', icon: BookOpen, title: website.educationTitle, text: website.educationBody },
    { id: 'outreach', icon: Users, title: website.outreachTitle, text: website.outreachBody },
  ] as const;
  return <>
    {page === 'home' && on('hero') && <>    <section className={`page-container hero${content.hero ? '' : ' hero-text'}`} aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="accent-dot" aria-hidden="true" />{website.heroEyebrow}</p>
        <h1 id="hero-title">{website.heroTitle.trimEnd()}{' '}<span>{website.heroEmphasis}</span></h1>
        <p className="mission">{website.heroMission}</p>
        <div className="hero-actions"><a className="primary-link" href={donationUrl}>{website.navDonate} <Heart size={18} aria-hidden="true" /></a><Link className="text-link" href="/our-work">{website.heroSecondary}</Link></div>
      </div>
      {content.hero && <Image {...content.hero} alt={content.hero.alt} sizes="(min-width: 1024px) 46vw, 100vw" className="hero-image" preload />}
    </section></>}

    {page === 'home' && on('results') && <section className="impact section-space" aria-label="Results and goals"><div className="page-container"><div className="results-grid">{(website.pages.results.length ? website.pages.results : milestones.map(step => ({ value: step.title, label: `${step.label}${step.text ? ' · ' + step.text : ''}` }))).map((result, i) => <div key={i}><p className="result-value">{result.value}</p><p>{result.label}</p></div>)}</div></div></section>}
    {page === 'home' && on('process') && website.pages.process.length === 3 && <section className="page-container section-space"><h2>How we reach a mother</h2><ol className="process-grid">{website.pages.process.map((step, i) => <li key={i}><span className="step-number">{i + 1}</span><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol><Link className="text-link" href="/our-work">Learn more about our work</Link></section>}

    {page === 'work' && on('about') && <>    <section id="about" className="direction-section section-space" aria-labelledby="direction-title"><div className="page-container editorial-grid">
      <div><h2 id="direction-title">{website.directionTitle}</h2></div>
      <div className="editorial-copy"><p>{website.directionStatus}</p><p>{website.directionBody}</p><p>{website.directionBelief}</p><div className="kit-panel"><h3>The Essential Antenatal Kit</h3><p className="plain-copy">{website.pages.kit || "Each MamaMeds Essential Antenatal kit includes a 3 month supply of folic acid and vitamin B12, iron, calcium, and vitamin C."}</p><p className="small-note">This kit does not replace hospital care.</p></div></div>
    </div></section></>}

    {page === 'work' && on('work') && <>    <section id="our-work" className="page-container section-space" aria-labelledby="work-title">
      <p className="eyebrow">{website.workEyebrow}</p><h2 id="work-title">{website.workTitle}</h2>
      <div className="work-grid">{work.map(({ id, icon: Icon, title, text }) => <article className="work-card" key={id}>
        {content.workPhotos[id] && <Image {...content.workPhotos[id]} alt={content.workPhotos[id].alt} className="work-photo" sizes="(min-width: 1024px) 30vw, 90vw" />}
        <div className="feature-icon"><Icon size={25} aria-hidden="true" /></div><h3>{title}</h3><p>{text}</p>
      </article>)}</div>
    </section></>}

    {page === 'work' && on('impact') && <>    <section id="impact" className="impact section-space" aria-labelledby="impact-title"><div className="page-container">
      <p className="eyebrow">{website.impactEyebrow}</p><h2 id="impact-title">{website.impactTitle}</h2>
      <ol className="roadmap" aria-label="Current impact and future targets">{milestones.map(step => <li key={step.label} className={step.current ? 'roadmap-current' : undefined}><p className="roadmap-label">{step.label}</p><h3>{step.title}</h3>{step.text && <p>{step.text}</p>}</li>)}</ol>
    </div></section></>}

    {page === 'home' && on('testimonial') && content.testimonial && <section id="her-words" className="her-words section-space" aria-labelledby="her-words-title"><div className="page-container testimonial-layout">
      <div><h2 className="eyebrow" id="her-words-title">{website.testimonialEyebrow}</h2><p className="section-intro">{website.testimonialIntro}</p></div>
      <MediaGrid items={[{ kind: 'video', video: content.testimonial }]} className="media-grid media-single" showTitles />
    </div></section>}

    {page === 'home' && on('homeActions') && <section className="page-container section-space action-grid" aria-label="Ways to help">
      {on('banner') && <Link href="/register" className="action-card"><span className="eyebrow">29 December</span><h2>Register for free antenatal medicine</h2><span>Register now</span></Link>}
      <Link href="/get-involved" className="action-card"><span className="eyebrow">Get involved</span><h2>Volunteer, partner or join our team</h2><span>Find your role</span></Link>
      <a href={donationUrl} className="action-card"><span className="eyebrow">Donate</span><h2>Help us reach more mothers</h2><span>Give today</span></a>
    </section>}

    {page === 'work' && on('gallery') && website.gallery.length > 0 && <section id="gallery" className="gallery-section section-space" aria-labelledby="gallery-title"><div className="page-container">
      <h2 id="gallery-title">{website.galleryTitle}</h2><p className="section-intro">{website.galleryIntro}</p>
      <MediaGrid items={website.gallery} />
    </div></section>}

    {page === 'work' && on('governance') && (website.pages.governance?.trim() || website.pages.consent?.trim()) && <section id="governance" className="page-container section-space governance-grid" aria-label="Governance and Consent">
      {website.pages.governance?.trim() && <div><h2>Governance</h2><p className="plain-copy">{website.pages.governance}</p></div>}
      {website.pages.consent?.trim() && <div><h2>Consent and privacy</h2><p className="plain-copy">{website.pages.consent}</p></div>}
    </section>}

    {page === 'work' && on('founder') && <>    <section id="founder" className="founder-section section-space" aria-labelledby="founder-title"><div className={`page-container ${content.founder ? 'editorial-grid' : 'founder-text'}`}>
      {content.founder && <Image {...content.founder} alt={content.founder.alt} sizes="(min-width: 1024px) 40vw, 90vw" className="founder-photo" />}
      <div className="editorial-copy"><p className="eyebrow">{website.founderEyebrow}</p><h2 id="founder-title">{website.founderTitle}</h2>{website.founderBiography.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
    </div></section></>}

    {page === 'involved' && <section id="get-involved" className="page-container section-space" aria-labelledby="involved-title">
      <p className="eyebrow">{website.involvedEyebrow}</p><h2 id="involved-title">{website.involvedTitle}</h2>
      <div className="involvement-grid">
        {on('volunteer') && <section id="volunteer" className="involvement-card" aria-labelledby="volunteer-title"><Users size={28} aria-hidden="true" /><h3 id="volunteer-title">{website.volunteerTitle}</h3><p>{website.volunteerBody}</p>{content.volunteerFormUrl && <a className="primary-link" href={content.volunteerFormUrl}>{website.volunteerButton} <Users size={18} aria-hidden="true" /></a>}</section>}
        <section id="donate" className="involvement-card giving-card" aria-labelledby="donate-title"><Heart size={28} aria-hidden="true" /><h3 id="donate-title">{website.donateTitle}</h3><p>{website.donateBody}</p><p className="giving-status">{website.donateStatus}</p><a className="primary-link" href={donationUrl}>{website.navDonate} <Heart size={18} aria-hidden="true" /></a></section>
      </div>
    </section>}
  </>;
}
