import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Content, formatDate } from 'v0-cms/react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { cms } from '@/lib/cms'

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
  return <><SiteHeader /><main>
    <section className="inner-hero article-hero"><div className="site-container inner-hero-inner"><div className="inner-hero-copy"><Link className="back-link" href="/blog/"><ArrowLeft aria-hidden="true" /> All articles</Link><span className="eyebrow"><span className="eyebrow-dot" /> {entry.data.date ? formatDate(entry.data.date) : 'Ideal Psych'}</span><h1>{entry.title}</h1><p>{entry.data.description}</p></div><div className="inner-hero-image"><img src="https://idealpsych.com/wp-content/uploads/2025/03/Ideal-Psych-Behavioral-Health-1.webp" alt="A calm, supportive behavioral health visit" /></div></div></section>
    <article className="article-body site-container"><Content markdown={entry.body} className="cms-prose" /></article>
  </main><SiteFooter /></>
}
