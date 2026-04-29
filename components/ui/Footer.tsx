import Link from 'next/link'

const navLinks = [
  ['/', 'Home'],
  ['/work', 'Work'],
  ['/services', 'Services'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
] as const

const socials = [
  { label: 'Instagram', href: 'https://instagram.com/clixmediagroup' },
  { label: 'TikTok', href: 'https://tiktok.com/@clixmediagroup' },
] as const

export default function Footer() {
  return (
    <footer
      className="bg-surface border-t border-border py-20 px-6"
      itemScope
      itemType="https://schema.org/LocalBusiness"
    >
      <meta itemProp="name" content="Clix Media Group" />
      <meta itemProp="url" content="https://clixmediagroup.com" />
      <meta itemProp="image" content="https://clixmediagroup.com/logo.svg" />
      <meta itemProp="priceRange" content="$$" />
      <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
        <meta itemProp="addressLocality" content="New York" />
        <meta itemProp="addressRegion" content="NY" />
        <meta itemProp="addressCountry" content="US" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-14">
        {/* Brand */}
        <div>
          <Link href="/" className="flex flex-col items-start mb-5" aria-label="Clix Media Group">
            <span className="font-display font-bold tracking-widest2 text-gold leading-none text-xl">CLIX</span>
            <div className="w-full h-px bg-gold/50 my-0.5" />
            <span className="font-accent font-light text-[8px] tracking-widest3 text-gold/75 uppercase">Media Group</span>
          </Link>
          <p className="font-sans text-sm text-muted leading-relaxed">
            We don&apos;t take photos.<br />We tell stories.
          </p>
          <p className="font-sans text-xs text-muted/60 mt-3">
            NYC · Brooklyn · Manhattan · The Bronx · NJ
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-5">Navigate</p>
          <nav className="flex flex-col gap-3" aria-label="Footer navigation">
            {navLinks.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="font-sans text-sm text-text/60 hover:text-gold transition-colors duration-300 w-fit"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-5">Connect</p>
          <div className="flex flex-col gap-2 mb-6">
            <a
              href="mailto:info@clixmediagroup.com"
              className="font-sans text-sm text-text/60 hover:text-gold transition-colors duration-300"
              itemProp="email"
            >
              info@clixmediagroup.com
            </a>
            <p className="font-sans text-sm text-text/60">New York City & Tri-State Area</p>
            <p className="font-sans text-xs text-muted">Available for travel worldwide</p>
          </div>
          <div className="flex gap-5">
            {socials.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-accent text-[10px] tracking-widest uppercase text-muted hover:text-gold transition-colors duration-300"
                itemProp="sameAs"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto mt-14 pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-sans text-xs text-muted">
          © {new Date().getFullYear()} Clix Media Group. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link
            href="/privacy"
            className="font-sans text-xs text-muted hover:text-gold transition-colors duration-300"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="font-sans text-xs text-muted hover:text-gold transition-colors duration-300"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  )
}
