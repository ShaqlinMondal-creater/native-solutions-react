import { ArrowUpRight } from 'lucide-react'
import BrandMark from './BrandMark'

const footerLinks = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Our work' },
  { href: '/about', label: 'About' },
  { href: '/#process', label: 'Process' },
  { href: '/contact', label: 'Contact' },
]

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-container">
        <div className="footer-brand">
          <a aria-label="Native Solutions home" className="brand-lockup" href="/">
            <BrandMark className="brand-mark" />
            <span className="brand-name">
              <span>Native</span>
              <span>Solutions</span>
            </span>
          </a>
          <p>
            Software engineering and digital solutions, thoughtfully made for
            what comes next.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="footer-nav">
          <span className="footer-label">Explore</span>
          {footerLinks.map(({ href, label }) => (
            <a href={href} key={href}>
              {label} <ArrowUpRight aria-hidden="true" size={13} />
            </a>
          ))}
        </nav>
        <div className="footer-domain">
          <span className="footer-label">Digital studio</span>
          <span>nativesolutions.live</span>
          <span className="footer-launching">Digital engineering agency</span>
        </div>
      </div>
      <div className="footer-bottom page-container">
        <span>© {new Date().getFullYear()} Native Solutions</span>
        <span>Independent thinking. Intentional engineering.</span>
        <a href="/#top">
          Back to top <ArrowUpRight aria-hidden="true" size={13} />
        </a>
      </div>
    </footer>
  )
}

export default SiteFooter
