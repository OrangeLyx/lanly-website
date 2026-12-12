import { useState } from 'react'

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
          <a href="/food-industry/" onClick={closeMenu}>Food Industry Applications</a>
          <a href="/food-oven-designs/" onClick={closeMenu}>Food Oven Designs</a>
          <a href="/industrial-applications/" onClick={closeMenu}>Industrial Applications</a>
          <a href="/industrial-oven-designs/" onClick={closeMenu}>Industrial Oven Designs</a>
          <a href="/service/" onClick={closeMenu}>Service</a>
          <a href="/support/" onClick={closeMenu}>Support</a>
          <a className="nav-cta" href="/contact-us/" onClick={closeMenu}>Contact Us</a>
        </nav>
      </header>
    </>
  )
}
