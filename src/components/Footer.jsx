export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <span className="brand-mark" aria-hidden="true">L</span>
        <div><strong>The Lanly Company</strong></div>
      </div>
      <address className="footer-address">
        <span>26201 Tungsten Road<br />Cleveland, Ohio 44132-2997</span>
      </address>
      <div className="footer-contact">
        <a href="tel:+12167311115">(216) 731-1115</a>
        <span>Fax: (216) 731-7900</span>
        <a href="mailto:sales@lanly.com">sales@lanly.com</a>
      </div>
      <a className="footer-social" href="https://www.linkedin.com/company/the-lanly-company/" target="_blank" rel="noopener noreferrer" aria-label="The Lanly Company on LinkedIn (opens in a new tab)">
        <svg width="28" height="28" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zM4.943 13.394V6.169H2.542v7.225zM3.743 5.182c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248s-1.359.54-1.359 1.248c0 .694.521 1.248 1.327 1.248zM8.651 13.394V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
        </svg>
      </a>
    </footer>
  )
}
