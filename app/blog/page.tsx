import Link from 'next/link'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Item, Reveal, Stagger } from '@/components/reveal'
import { cms } from '@/lib/cms'
import { formatDate } from 'v0-cms/react'

export const metadata = { title: 'Mental Health Blog | Ideal Psych', description: 'Mental health education, psychiatric care tips, and personal wellness insights from Ideal Psych Behavioral Health.' }

const covers = ['/Home-2.webp', '/Ideal-Psych-Behavioral-Health-1.webp', '/Individual-Therapy.webp', '/Psychiatric-Evaluations.webp']

export default async function BlogPage() {
  const entries = (await cms.getEntries('blog')).filter((entry) => entry.data.status === 'published').sort((a, b) => String(b.data.date ?? '').localeCompare(String(a.data.date ?? '')))
  return <><SiteHeader /><main>
    <section className="inner-hero">
      <div className="site-container inner-hero-inner">
        <Stagger className="inner-hero-copy" onMount gap={0.1}>
          <Item><span className="eyebrow"><span className="eyebrow-dot" /> Ideas for your well-being</span></Item>
          <Item><h1>Thoughtful notes for your mental wellness.</h1></Item>
          <Item><p>Helpful perspectives on mental health, psychiatric care, and finding support, shared by Ideal Psych.</p></Item>
        </Stagger>
        <Reveal x={32} delay={0.2}><div className="inner-hero-image"><img src="/Home.webp" alt="A calm and welcoming mental health care space" /></div></Reveal>
      </div>
    </section>

    <Stagger className="blog-list site-container" gap={0.1}>
      {entries.length ? entries.map((entry, index) => (
        <Item key={entry.slug}>
          <article className="blog-card">
            <div className="blog-card-image"><img src={covers[index % covers.length]} alt="" loading="lazy" /></div>
            <div className="blog-card-content">
              <div className="blog-card-meta">
                <span><CalendarDays aria-hidden="true" /> {entry.data.date ? formatDate(entry.data.date) : 'Ideal Psych'}</span>
                <span className="tag-pill">{entry.data.tags?.[0] ?? 'Mental wellness'}</span>
              </div>
              <h2><Link href={`/blog/${entry.slug}/`}>{entry.title}</Link></h2>
              <p>{entry.data.description}</p>
              <span className="text-link">Read article <ArrowRight aria-hidden="true" /></span>
            </div>
          </article>
        </Item>
      )) : <p className="empty-note">New articles are on the way. In the meantime, our team is happy to answer your questions.</p>}
    </Stagger>

    <section className="contact-band">
      <Reveal className="site-container">
        <div className="contact-band-inner">
          <div><span className="eyebrow">Need a little support?</span><h2>We’re here when you’re ready.</h2></div>
          <Link className="btn btn-light" href="/contact/">Contact our team <ArrowRight aria-hidden="true" /></Link>
        </div>
      </Reveal>
    </section>
  </main><SiteFooter /></>
}