import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { serviceLinks } from '@/content/pages'

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="site-container footer-top">
      <div className="footer-brand">
        <Link className="brand footer-logo" href="/" aria-label="Ideal Psych home"><img src="/ideal-psych-logo.png" alt="Ideal Psych Behavioral Health" /></Link>
        <p>Thoughtful mental health care, centered on you.</p>
      </div>
      <div className="footer-col"><h2>Explore</h2><Link href="/about/">About us</Link><Link href="/blog/">Blog</Link><Link href="/service-areas/">Service areas</Link><Link href="/careers/">Careers</Link><Link href="/contact/">Contact</Link></div>
      <div className="footer-col"><h2>Our services</h2>{serviceLinks.map((item) => <Link key={item.href} href={item.href}>{item.title}</Link>)}</div>
      <div className="footer-col footer-contact">
        <h2>Get in touch</h2>
        <a href="tel:+17326884875"><Phone aria-hidden="true" /> (732) 688-4875</a>
        <a href="mailto:idealpsychiatrynj@outlook.com"><Mail aria-hidden="true" /> idealpsychiatrynj@outlook.com</a>
        <a href="https://maps.google.com/?q=1145+Bordentown+Ave+Suite+18+Parlin+NJ+08859" target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /> <span>1145 Bordentown Ave, Suite 18<br />Parlin, NJ 08859</span></a>
      </div>
    </div>
    <div className="site-container footer-bottom"><span>© {new Date().getFullYear()} Ideal Psych Behavioral Health</span><span>Care is personal. Your privacy matters.</span></div>
  </footer>
}