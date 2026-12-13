'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const services = [
  ['Psychiatric Evaluations', '/psychiatric-evaluations/'],
  ['Individual Therapy', '/individual-therapy/'],
  ['Medication Management', '/medication-management/'],
  ['Addiction Services', '/addiction-services/'],
  ['Telepsychiatry Options', '/telepsychiatry-options/'],
]
const primaryLinks = [
  ['About', '/about/'],
  ['Blog', '/blog/'],
  ['Service Areas', '/service-areas/'],
  ['Careers', '/careers/'],
  ['Contact', '/contact/'],
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="site-container utility-inner">
          <span>Thoughtful mental health care, close to home</span>
          <a href="tel:+17326884875"><Phone aria-hidden="true" /> Office: (732) 688-4875</a>
        </div>
      </div>
      <div className="site-container header-main">
        <Link className="brand" href="/" aria-label="Ideal Psych Behavioral Health home">
          <img src="/ideal-psych-logo.png" alt="Ideal Psych Behavioral Health" />
        </Link>
        <button className="mobile-menu-button" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          {primaryLinks.slice(0, 1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <div className="nav-dropdown">
            <button type="button" aria-haspopup="true">Services <ChevronDown aria-hidden="true" /></button>
            <div className="nav-dropdown-menu">
              {services.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </div>
          </div>
          {primaryLinks.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Button className="header-cta" nativeButton={false} render={<Link href="/contact/" />}>Schedule a consultation</Button>
      </div>
      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
        <Link href="/" onClick={() => setOpen(false)}>Home</Link>
        <Link href="/about/" onClick={() => setOpen(false)}>About</Link>
        <details>
          <summary>Services <ChevronDown aria-hidden="true" /></summary>
          <div className="mobile-service-links">{services.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}</div>
        </details>
        {primaryLinks.slice(1).map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Button nativeButton={false} render={<Link href="/contact/" onClick={() => setOpen(false)} />}>Schedule a consultation</Button>
      </nav>}
    </header>
  )
}
