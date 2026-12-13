import Link from 'next/link'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Reveal } from '@/components/reveal'
import { cms } from '@/lib/cms'
import { formatDate } from 'v0-cms/react'

export const metadata = { title: 'Mental Health Blog | Ideal Psych', description: 'Mental health education, psychiatric care tips, and personal wellness insights from Ideal Psych Behavioral Health.' }

export default async function BlogPage() {
  const entries = (await cms.getEntries('blog')).filter((entry) => entry.data.status === 'published').sort((a, b) => String(b.data.date ?? '').localeCompare(String(a.data.date ?? '')))
  return <><SiteHeader /><main>
    <section className="inner-hero"><div className="site-container inner-hero-inner"><span className="eyebrow"><span className="eyebrow-dot" /> Ideas for your well-being</span><h1>Thoughtful notes for<br /><em>your mental wellness.</em></h1><p>Helpful perspectives on mental health, psychiatric care, and finding support—shared by Ideal Psych.</p></div><span className="inner-hero-mark" aria-hidden="true">IP</span></section>
    <section className="blog-list site-container">{entries.length ? entries.map((entry, index) => <Reveal key={entry.slug} delay={index * 0.06}><article className="blog-card"><div className="blog-card-image"><img src={index % 2 === 0 ? 'https://idealpsych.com/wp-content/uploads/2025/03/Home-2.webp' : 'https://idealpsych.com/wp-content/uploads/2025/03/Ideal-Psych-Behavioral-Health-1.webp'} alt="" loading="lazy" /></div><div className="blog-card-content"><div className="blog-card-meta"><span><CalendarDays aria-hidden="true" /> {entry.data.date ? formatDate(entry.data.date) : 'Ideal Psych'}</span><span>{entry.data.tags?.[0] ?? 'Mental wellness'}</span></div><h2><Link href={`/blog/${entry.slug}/`}>{entry.title}</Link></h2><p>{entry.data.description}</p><Link className="text-link" href={`/blog/${entry.slug}/`}>Read article <ArrowRight aria-hidden="true" /></Link></div></article></Reveal>) : <p className="empty-note">New articles are on the way. In the meantime, our team is happy to answer your questions.</p>}</section>
    <section className="contact-band"><div className="site-container contact-band-inner"><div><span className="eyebrow">Need a little support?</span><h2>We’re here when you’re ready.</h2></div><Link className="button button-secondary" href="/contact/">Contact our team <ArrowRight aria-hidden="true" /></Link></div></section>
  </main><SiteFooter /></>
}
