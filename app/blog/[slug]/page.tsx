import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CalendarDays } from 'lucide-react'
import { Content, formatDate } from 'v0-cms/react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Item, Reveal, Stagger } from '@/components/reveal'
import { ReadingProgress } from '@/components/reading-progress'
import { cms } from '@/lib/cms'

const covers = ['/Home-2.webp', '/Ideal-Psych-Behavioral-Health-1.webp', '/Individual-Therapy.webp', '/Psychiatric-Evaluations.webp']

export async function generateStaticParams() {
  const entries = await cms.getEntries('blog')
  return entries.filter((entry) => entry.data.status === 'published').map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = await cms.getEntry('blog', slug)
  if (!entry || entry.data.status !== 'published') return { title: 'Article not found | Ideal Psych' }
  return { title: `${entry.title} | Ideal Psych`, description: entry.data.description }
}

export default async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = await cms.getEntry('blog', slug)
  if (!entry || entry.data.status !== 'published') notFound()

  const related = (await cms.getEntries('blog'))
    .filter((item) => item.data.status === 'published' && item.slug !== slug)
    .sort((a, b) => String(b.data.date ?? '').localeCompare(String(a.data.date ?? '')))
    .slice(0, 2)

  return <><ReadingProgress /><SiteHeader /><main>
    <section className="inner-hero article-hero">
      <div className="site-container inner-hero-inner">
        <Stagger className="inner-hero-copy" onMount gap={0.1}>
          <Item><Link className="back-link" href="/blog/"><ArrowLeft aria-hidden="true" /> All articles</Link></Item>
          <Item><span className="eyebrow"><span className="eyebrow-dot" /> {entry.data.date ? formatDate(entry.data.date) : 'Ideal Psych'}</span></Item>
          <Item><h1>{entry.title}</h1></Item>
          <Item><p>{entry.data.description}</p></Item>
        </Stagger>
        <Reveal x={32} delay={0.2}><div className="inner-hero-image"><img src="/Individual-Therapy.webp" alt="A calm, supportive behavioral health visit" /></div></Reveal>
      </div>
    </section>

    <article className="article-body site-container">
      <Reveal y={20}><Content markdown={entry.body} className="cms-prose" /></Reveal>
      <Reveal y={20}>
        <div className="article-cta">
          <div><h2>Questions about what you’ve read?</h2><p>Our team is happy to talk about care options and next steps.</p></div>
          <Link className="btn btn-primary" href="/contact/">Talk with our team <ArrowRight aria-hidden="true" /></Link>
        </div>
      </Reveal>
    </article>

    {related.length > 0 && <section className="related-section site-container">
      <Reveal><h2>Keep reading</h2></Reveal>
      <Stagger className="related-grid" gap={0.1}>
        {related.map((item, index) => (
          <Item key={item.slug}>
            <article className="blog-card">
              <div className="blog-card-image"><img src={covers[(index + 1) % covers.length]} alt="" loading="lazy" /></div>
              <div className="blog-card-content">
                <div className="blog-card-meta">
                  <span><CalendarDays aria-hidden="true" /> {item.data.date ? formatDate(item.data.date) : 'Ideal Psych'}</span>
                  <span className="tag-pill">{item.data.tags?.[0] ?? 'Mental wellness'}</span>
                </div>
                <h2><Link href={`/blog/${item.slug}/`}>{item.title}</Link></h2>
                <p>{item.data.description}</p>
                <span className="text-link">Read article <ArrowRight aria-hidden="true" /></span>
              </div>
            </article>
          </Item>
        ))}
      </Stagger>
    </section>}
  </main><SiteFooter /></>
}