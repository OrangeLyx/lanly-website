import { useState } from 'react'
import { foodApplications } from '../data/foodApplications'
import { foodOvenDesigns, ovenDetailsHref } from '../data/foodOvenDesigns'
import { industries, productCategories } from '../data/products'

const serviceItems = [
  { label: 'Custom Services', href: '/service/#custom-services' },
  { label: 'Field Service', href: '/service/#field-service' },
  { label: 'Installation and Start Up', href: '/service/#installation-start-up' },
  { label: 'Equipment Retrofits and Upgrades', href: '/service/#equipment-retrofits' },
  { label: 'Safety Audits', href: '/service/#safety-audits' },
  { label: 'Careers', href: '/service/#careers' },
]

const supportItems = [
  { label: 'Development Laboratory', href: '/support/#development-laboratory' },
  { label: 'Literature', href: '/support/#literature' },
  { label: 'Photo Gallery', href: '/support/#photo-gallery' },
  { label: 'Technical Notes', href: '/support/#technical-notes' },
  { label: 'News & Events', href: '/support/#news-events' },
  { label: 'Glossary', href: '/support/#glossary' },
  { label: 'Links', href: '/support/#links' },
]

function toHash(label) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function NavDropdown({ label, href, items, closeMenu }) {
  return (
    <div className="nav-dropdown">
      <a className="nav-dropdown-trigger" href={href} onClick={closeMenu}>{label}</a>
      <div className="nav-submenu">
        {items.map((item) => (
          <a key={item.label} href={item.href} onClick={closeMenu}>{item.label}</a>
        ))}
      </div>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const isSubpage = path !== '/'
  const closeMenu = () => setOpen(false)

  return (
    <>
      <header className="site-header">
        <div className="site-header-top">
          <a className="brand" href={isSubpage ? '/' : '#top'} aria-label="The Lanly Company">
            <span className="brand-mark" aria-hidden="true">L</span>
            <span className="brand-copy">
              <strong>The Lanly Company</strong>
            </span>
          </a>

          <a className="header-tagline" href={isSubpage ? '/' : '#top'}>A New Dimension In Heat Processing Equipment</a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
            <span className="sr-only">Menu</span>
          </button>
        </div>

        <nav id="site-navigation" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Primary navigation">
          <a href={isSubpage ? '/' : '#top'} onClick={closeMenu}>Home</a>
          <NavDropdown
            label="Food Industry Applications"
            href="/food-industry/"
            closeMenu={closeMenu}
            items={foodApplications.map((item) => ({
              label: item.name,
              href: item.name === 'Bagels' ? '/food-industry/bagels-baking-ovens/' : `/food-industry/#${toHash(item.name)}`,
            }))}
          />
          <NavDropdown
            label="Food Oven Designs"
            href="/food-oven-designs/"
            closeMenu={closeMenu}
            items={foodOvenDesigns.map((item) => ({ label: item.name, href: ovenDetailsHref(item.name) }))}
          />
          <NavDropdown
            label="Industrial Applications"
            href="/industrial-applications/"
            closeMenu={closeMenu}
            items={industries.map((item) => ({ label: item.name, href: `/industrial-applications/#${toHash(item.name)}` }))}
          />
          <NavDropdown
            label="Industrial Oven Designs"
            href="/industrial-oven-designs/"
            closeMenu={closeMenu}
            items={[
              { label: 'Batch Ovens', href: '/industrial-oven-designs/#batch-ovens' },
              { label: 'Continuous Ovens', href: '/industrial-oven-designs/#continuous-ovens' },
              { label: 'Custom Designs', href: '/industrial-oven-designs/#custom-designs' },
            ]}
          />
          <NavDropdown label="Service" href="/service/" items={serviceItems} closeMenu={closeMenu} />
          <NavDropdown label="Support" href="/support/" items={supportItems} closeMenu={closeMenu} />
          <a className="nav-cta" href="/contact-us/" onClick={closeMenu}>Contact Us</a>
        </nav>
      </header>
    </>
  )
}
