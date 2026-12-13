import { notFound } from 'next/navigation'
import { SitePage } from '@/components/site-page'
import { pages } from '@/content/pages'

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = pages[slug]
  if (!page) return { title: 'Page not found | Ideal Psych' }
  return { title: `${page.eyebrow} | Ideal Psych`, description: page.intro }
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!pages[slug]) notFound()
  return <SitePage slug={slug} />
}
