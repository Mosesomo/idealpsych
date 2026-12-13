'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, Phone, X } from 'lucide-react'

const services = [
  ['Psychiatric Evaluations', '/psychiatric-evaluations/'],
  ['Individual Therapy', '/individual-therapy/'],
  ['Medication Management', '/medication-management/'],
  ['Addiction Services', '/addiction-services/'],
  ['Telepsychiatry Options', '/telepsychiatry-options/'],
]
const beforeServices = [
  ['Home', '/'],
  ['About', '/about/'],
]
const afterServices = [
  ['Blog', '/blog/'],
  ['Service Areas', '/service-areas/'],
  ['Careers', '/careers/'],
  ['Contact', '/contact/'],
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname() ?? '/'
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, '')))
  const close = () => setOpen(false)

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

        <nav className="desktop-nav" aria-label="Main navigation">
          {beforeServices.map(([label, href]) => <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined}>{label}</Link>)}
          <div className="nav-dropdown">
            <button type="button" aria-haspopup="true">Services <ChevronDown aria-hidden="true" /></button>
            <div className="nav-dropdown-menu">
              {services.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </div>
          </div>
          {afterServices.map(([label, href]) => <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined}>{label}</Link>)}
        </nav>

        <Link className="btn btn-primary btn-sm header-cta" href="/contact/">Schedule a consultation</Link>

        <button className="mobile-menu-button" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
        {beforeServices.map(([label, href]) => <Link key={href} href={href} onClick={close}>{label}</Link>)}
        <details>
          <summary>Services <ChevronDown aria-hidden="true" /></summary>
          <div className="mobile-service-links">{services.map(([label, href]) => <Link key={href} href={href} onClick={close}>{label}</Link>)}</div>
        </details>
        {afterServices.map(([label, href]) => <Link key={href} href={href} onClick={close}>{label}</Link>)}
        <Link className="btn btn-primary" href="/contact/" onClick={close}>Schedule a consultation</Link>
      </nav>}
    </header>
  )
}