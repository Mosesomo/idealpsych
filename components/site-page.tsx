import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Brain, HeartHandshake, Laptop, Pill, ScanFace } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Reveal } from '@/components/reveal'
import { pages, serviceLinks, type PageData } from '@/content/pages'

const icons = [ScanFace, HeartHandshake, Pill, Brain, Laptop]

function ContactBand() {
  return <section className="contact-band"><div className="site-container contact-band-inner"><div><span className="eyebrow">A first step can be simple</span><h2>Ready to talk with someone?</h2><p>Our team can help you learn about care and find a next step that feels right.</p></div><Button variant="secondary" render={<Link href="/contact/" />}>Get in touch <ArrowRight data-icon="inline-end" /></Button></div></section>
}

function ServiceCards() {
  return <div className="service-grid">{serviceLinks.map((service, index) => {
    const Icon = icons[index]
    return <Reveal key={service.href} delay={index * 0.055}><Link className="service-card" href={service.href}><span className="service-icon"><Icon aria-hidden="true" /></span><h3>{service.title}</h3><p>{service.summary}</p><span className="text-link">Explore service <ArrowUpRight aria-hidden="true" /></span></Link></Reveal>
  })}</div>
}

function HomePage() {
  return <>
    <section className="home-hero"><div className="site-container home-hero-grid"><div className="home-copy"><span className="eyebrow"><span className="eyebrow-dot" /> Mental health care in New Jersey</span><h1>Feel heard.<br /><em>Find your way forward.</em></h1><p>Personalized psychiatric care and therapy, grounded in compassion and built around you.</p><div className="hero-actions"><Button render={<Link href="/contact/" />}>Schedule a consultation <ArrowRight data-icon="inline-end" /></Button><a className="quiet-link" href="tel:+17326884875">Call (732) 688-4875</a></div><div className="hero-note"><span className="note-mark">i</span><span>In-person care in Parlin, NJ<br />Telepsychiatry options available</span></div></div><div className="hero-visual"><img src="https://idealpsych.com/wp-content/uploads/2025/03/Home-2.webp" alt="A welcoming therapy session at Ideal Psych" /><div className="image-caption"><span>Care that starts with listening</span><span className="caption-mark">IP</span></div></div></div></section>
    <section className="intro-section"><div className="site-container intro-grid"><Reveal><div><span className="eyebrow">Welcome to Ideal Psych</span><h2>There’s no one-size-fits-all path to feeling better.</h2></div></Reveal><Reveal delay={0.08}><div className="intro-copy"><p>Every person comes with a different story. We take time to understand yours, then work together on care that feels considered, practical, and personal.</p><Link className="text-link" href="/about/">Get to know us <ArrowRight aria-hidden="true" /></Link></div></Reveal></div></section>
    <section className="services-section"><div className="site-container"><Reveal><div className="section-heading"><div><span className="eyebrow">How we can help</span><h2>Support for the whole journey.</h2></div><p>Explore a range of mental health services, with care shaped around your needs and goals.</p></div></Reveal><ServiceCards /></div></section>
    <section className="approach-section"><div className="site-container approach-grid"><div className="approach-image"><img src="https://idealpsych.com/wp-content/uploads/2025/03/Ideal-Psych-Behavioral-Health-1.webp" alt="A clinician offering attentive, one-to-one support" loading="lazy" /><span className="image-side-note">A little more human.</span></div><Reveal><div className="approach-copy"><span className="eyebrow">The Ideal Psych approach</span><h2>Good care starts with being listened to.</h2><p>We believe feeling understood is an important part of care. Our clinicians make room for your questions, respect your privacy, and build plans together with you.</p><ul className="check-list"><li>Care built around your individual goals</li><li>Experienced, compassionate clinicians</li><li>In-person and online appointment options</li></ul><Button variant="outline" render={<Link href="/about/" />}>More about our approach <ArrowRight data-icon="inline-end" /></Button></div></Reveal></div></section>
    <section className="location-section"><div className="site-container location-inner"><div><span className="eyebrow">Rooted in New Jersey</span><h2>Here for our community.</h2><p>Visit our Parlin office or ask about secure telepsychiatry options available for your care.</p></div><div className="location-card"><span className="location-pin"><ScanFace aria-hidden="true" /></span><div><strong>Ideal Psych Behavioral Health</strong><span>1145 Bordentown Ave, Suite 18<br />Parlin, NJ 08859</span><a href="https://maps.google.com/?q=1145+Bordentown+Ave+Suite+18+Parlin+NJ+08859" target="_blank" rel="noreferrer">Get directions <ArrowUpRight aria-hidden="true" /></a></div></div></div></section>
    <ContactBand />
  </>
}

function DetailPage({ data }: { data: PageData }) {
  const fallbackImage = 'https://idealpsych.com/wp-content/uploads/2025/03/Home-2.webp'
  return <>
    <section className="inner-hero"><div className="site-container inner-hero-inner">
      <div className="inner-hero-copy"><span className="eyebrow"><span className="eyebrow-dot" /> {data.eyebrow}</span><h1>{data.title}</h1><p>{data.intro}</p><div className="hero-actions"><Button render={<Link href="/contact/" />}>Talk with our team <ArrowRight data-icon="inline-end" /></Button><a className="quiet-link" href="tel:+17326884875">(732) 688-4875</a></div></div>
      <div className="inner-hero-image"><img src={data.image ?? fallbackImage} alt={data.imageAlt ?? 'Mental health care at Ideal Psych'} /></div>
    </div><span className="inner-hero-mark" aria-hidden="true">IP</span></section>
    <section className="detail-content site-container">
      {data.sections.map((section, index) => <Reveal key={section.heading} delay={index * 0.06}><section className="detail-section"><div className="detail-index font-mono">{String(index + 1).padStart(2, '0')}</div><div><h2>{section.heading}</h2><p>{section.body}</p>{section.items && <ul className="detail-list">{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}</div></section></Reveal>)}
      {data.eyebrow === 'Contact Ideal Psych' && <div className="contact-details"><a href="tel:+17326884875"><span>Office</span><strong>(732) 688-4875</strong></a><a href="tel:+18622648062"><span>Personal</span><strong>(862) 264-8062</strong></a><a href="mailto:idealpsychiatrynj@outlook.com"><span>Email</span><strong>idealpsychiatrynj@outlook.com</strong></a></div>}
      {data.eyebrow === 'Careers' && <p className="small-note">For current openings, contact careers@idealpsychiatrynj.com. Please avoid sending sensitive health information by email.</p>}
          </section>
    {data.eyebrow === 'About Ideal Psych' && <section className="services-section"><div className="site-container"><div className="section-heading"><div><span className="eyebrow">Our services</span><h2>Care for different needs.</h2></div></div><ServiceCards /></div></section>}
    <ContactBand />
  </>
}

export function SitePage({ slug }: { slug?: string }) {
  const data = slug ? pages[slug] : undefined
  return <><SiteHeader /><main>{data ? <DetailPage data={data} /> : <HomePage />}</main><SiteFooter /></>
}
