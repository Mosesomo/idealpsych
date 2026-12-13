import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Brain, Check, HeartHandshake, Laptop, Mail, MapPin, Phone, Pill, ScanFace, Video } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Float, Item, Reveal, Stagger } from '@/components/reveal'
import { pages, serviceLinks, type PageData } from '@/content/pages'

const icons = [ScanFace, HeartHandshake, Pill, Brain, Laptop]

// Swap any of these paths to change the imagery used across the home page.
const images = {
  hero: '/Home-2.webp',
  approach: '/Ideal-Psych-Behavioral-Health-1.webp',
  location: '/About.webp',
  fallback: '/Home-2.webp',
}

const steps = [
  { title: 'Reach out', body: 'Call, email, or request a consultation. Our team will answer your questions and help you choose a first step.' },
  { title: 'Meet your clinician', body: 'Your first visit is a conversation about what you are experiencing and what you hope will change.' },
  { title: 'Build your plan', body: 'Together you decide on care that fits, from therapy and medication to telepsychiatry, and adjust it as you go.' },
]

function ContactBand() {
  return (
    <section className="contact-band">
      <Reveal className="site-container">
        <div className="contact-band-inner">
          <div>
            <span className="eyebrow">A first step can be simple</span>
            <h2>Ready to talk with someone?</h2>
            <p>Our team can help you learn about care and find a next step that feels right.</p>
          </div>
          <Link className="btn btn-light" href="/contact/">Get in touch <ArrowRight aria-hidden="true" /></Link>
        </div>
      </Reveal>
    </section>
  )
}

function ServiceCards() {
  return (
    <Stagger className="service-grid" gap={0.09}>
      {serviceLinks.map((service, index) => {
        const Icon = icons[index]
        return (
          <Item key={service.href}>
            <Link className="service-card" href={service.href}>
              <div className="service-card-media">
                <img className="service-card-image" src={service.image} alt={service.imageAlt} loading="lazy" />
                <span className="service-icon"><Icon aria-hidden="true" /></span>
              </div>
              <div className="service-card-copy">
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <span className="text-link">Explore service <ArrowUpRight aria-hidden="true" /></span>
              </div>
            </Link>
          </Item>
        )
      })}
    </Stagger>
  )
}

function HomePage() {
  return <>
    <section className="home-hero">
      <div className="site-container home-hero-grid">
        <Stagger className="home-copy" onMount gap={0.1} delay={0.05}>
          <Item><span className="pill"><span className="pill-dot" /> Mental health care in New Jersey</span></Item>
          <Item><h1>Feel heard. Find your way forward.</h1></Item>
          <Item><p>Personalized psychiatric care and therapy, grounded in compassion and built around you.</p></Item>
          <Item>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/contact/">Schedule a consultation <ArrowRight aria-hidden="true" /></Link>
              <a className="btn btn-ghost" href="tel:+17326884875"><Phone aria-hidden="true" /> (732) 688-4875</a>
            </div>
          </Item>
          <Item>
            <ul className="hero-points">
              <li><Check aria-hidden="true" /> In-person care in Parlin, NJ</li>
              <li><Check aria-hidden="true" /> Telepsychiatry options</li>
              <li><Check aria-hidden="true" /> Private and confidential</li>
            </ul>
          </Item>
        </Stagger>
        <Reveal className="hero-visual" x={36} delay={0.25}>
          <div className="hero-frame"><img src={images.hero} alt="A welcoming therapy session at Ideal Psych" /></div>
          <Float className="float-card float-card-b" distance={7} duration={5.5}>
            <span className="float-icon"><MapPin aria-hidden="true" /></span><div><strong>Parlin, New Jersey</strong><span>Visit our office</span></div>
          </Float>
          <Float className="float-card float-card-a" distance={9} duration={6.5} delay={0.8}>
            <span className="float-icon"><Video aria-hidden="true" /></span><div><strong>Telepsychiatry</strong><span>Secure video visits from home</span></div>
          </Float>
        </Reveal>
      </div>
    </section>

    <section className="intro-section">
      <div className="site-container intro-grid">
        <Reveal>
          <div>
            <span className="eyebrow">Welcome to Ideal Psych</span>
            <h2>There’s no one-size-fits-all path to feeling better.</h2>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="intro-copy">
            <p>Every person comes with a different story. We take time to understand yours, then work together on care that feels considered, practical, and personal.</p>
            <Link className="text-link" href="/about/">Get to know us <ArrowRight aria-hidden="true" /></Link>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="services-section">
      <div className="site-container">
        <Reveal>
          <div className="section-heading">
            <div><span className="eyebrow">How we can help</span><h2>Support for the whole journey.</h2></div>
            <p>Explore a range of mental health services, with care shaped around your needs and goals.</p>
          </div>
        </Reveal>
        <ServiceCards />
      </div>
    </section>

    <section className="process-section">
      <div className="site-container process-grid">
        <Reveal x={-24}>
          <div className="process-intro">
            <span className="eyebrow">Getting started</span>
            <h2>What to expect from your first weeks.</h2>
            <p>Starting care can feel like a big step. We keep it clear and unhurried, and you stay in control of the pace.</p>
          </div>
        </Reveal>
        <Stagger className="process-steps" gap={0.12}>
          {steps.map((step) => <Item key={step.title} className="process-step"><div><h3>{step.title}</h3><p>{step.body}</p></div></Item>)}
        </Stagger>
      </div>
    </section>

    <section className="approach-section">
      <div className="site-container approach-grid">
        <Reveal x={-32}>
          <div className="approach-image">
            <div className="frame"><img src={images.approach} alt="A clinician offering attentive, one-to-one support" loading="lazy" /></div>
            <span className="image-side-note">A little more human.</span>
          </div>
        </Reveal>
        <Reveal x={32} delay={0.1}>
          <div className="approach-copy">
            <span className="eyebrow">The Ideal Psych approach</span>
            <h2>Good care starts with being listened to.</h2>
            <p>We believe feeling understood is an important part of care. Our clinicians make room for your questions, respect your privacy, and build plans together with you.</p>
            <ul className="check-list">
              <li>Care built around your individual goals</li>
              <li>Experienced, compassionate clinicians</li>
              <li>In-person and online appointment options</li>
            </ul>
            <Link className="btn btn-ghost" href="/about/">More about our approach <ArrowRight aria-hidden="true" /></Link>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="location-section">
      <Reveal className="site-container" y={24}>
        <div className="location-panel">
          <div>
            <span className="eyebrow">Rooted in New Jersey</span>
            <h2>Here for our community.</h2>
            <p>Visit our Parlin office or ask about secure telepsychiatry options available for your care.</p>
          </div>
          <div className="location-card">
            <img src={images.location} alt="The Ideal Psych Behavioral Health care team" loading="lazy" />
            <div className="location-card-body">
              <span className="location-pin"><MapPin aria-hidden="true" /></span>
              <div>
                <strong>Ideal Psych Behavioral Health</strong>
                <span>1145 Bordentown Ave, Suite 18<br />Parlin, NJ 08859</span>
                <a href="https://maps.google.com/?q=1145+Bordentown+Ave+Suite+18+Parlin+NJ+08859" target="_blank" rel="noreferrer">Get directions <ArrowUpRight aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>

    <ContactBand />
  </>
}

function DetailPage({ data }: { data: PageData }) {
  const isContact = data.eyebrow === 'Contact Ideal Psych'
  return <>
    <section className="inner-hero">
      <div className="site-container inner-hero-inner">
        <Stagger className="inner-hero-copy" onMount gap={0.1}>
          <Item><span className="eyebrow"><span className="eyebrow-dot" /> {data.eyebrow}</span></Item>
          <Item><h1>{data.title}</h1></Item>
          <Item><p>{data.intro}</p></Item>
          <Item>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/contact/">Talk with our team <ArrowRight aria-hidden="true" /></Link>
              <a className="btn btn-ghost" href="tel:+17326884875"><Phone aria-hidden="true" /> (732) 688-4875</a>
            </div>
          </Item>
        </Stagger>
        <Reveal x={32} delay={0.2}><div className="inner-hero-image"><img src={data.image ?? images.fallback} alt={data.imageAlt ?? 'Mental health care at Ideal Psych'} /></div></Reveal>
      </div>
    </section>

    <div className="site-container detail-layout">
      <div className="detail-content">
        {data.sections.map((section, index) => (
          <Reveal key={section.heading} delay={index * 0.05}>
            <section className="detail-section">
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
              {section.items && <ul className="detail-list">{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          </Reveal>
        ))}
        {isContact && <Stagger className="contact-details" gap={0.1}>
          <Item><a href="tel:+17326884875"><span>Office</span><strong>(732) 688-4875</strong></a></Item>
          <Item><a href="tel:+18622648062"><span>Personal</span><strong>(862) 264-8062</strong></a></Item>
          <Item><a href="mailto:idealpsychiatrynj@outlook.com"><span>Email</span><strong>idealpsychiatrynj@outlook.com</strong></a></Item>
        </Stagger>}
        {data.eyebrow === 'Careers' && <p className="small-note">For current openings, contact careers@idealpsychiatrynj.com. Please avoid sending sensitive health information by email.</p>}
      </div>

      {/* Not wrapped in a motion element, so position: sticky keeps working. */}
      {!isContact && <aside className="detail-aside">
        <h2>Talk with our team</h2>
        <p>Questions about services or getting started? We’re happy to help you find a next step.</p>
        <div className="aside-links">
          <a href="tel:+17326884875"><Phone aria-hidden="true" /> (732) 688-4875</a>
          <a href="mailto:idealpsychiatrynj@outlook.com"><Mail aria-hidden="true" /> idealpsychiatrynj@outlook.com</a>
          <a href="https://maps.google.com/?q=1145+Bordentown+Ave+Suite+18+Parlin+NJ+08859" target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /> 1145 Bordentown Ave, Suite 18, Parlin, NJ</a>
        </div>
        <Link className="btn btn-light" href="/contact/">Schedule a consultation</Link>
      </aside>}
    </div>

    {data.eyebrow === 'About Ideal Psych' && <section className="services-section">
      <div className="site-container">
        <Reveal><div className="section-heading"><div><span className="eyebrow">Our services</span><h2>Care for different needs.</h2></div></div></Reveal>
        <ServiceCards />
      </div>
    </section>}
    <ContactBand />
  </>
}

export function SitePage({ slug }: { slug?: string }) {
  const data = slug ? pages[slug] : undefined
  return <><SiteHeader /><main>{data ? <DetailPage data={data} /> : <HomePage />}</main><SiteFooter /></>
}