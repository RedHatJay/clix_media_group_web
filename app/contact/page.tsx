import type { Metadata } from 'next'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact & Booking | Book Your Photography Session',
  description:
    'Ready to book? Contact Clix Media Group to check availability and pricing for your wedding, maternity, portrait, or commercial photography session in NYC.',
  alternates: { canonical: 'https://clixmediagroup.com/contact' },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <div className="pt-40 pb-16 px-6 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_30%,rgba(201,169,98,0.06),transparent)]" />
        <div className="max-w-7xl mx-auto relative z-10">
          <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-4">
            Get In Touch
          </p>
          <h1
            className="font-display font-light text-text"
            style={{ fontSize: 'clamp(2.5rem,7vw,5rem)' }}
          >
            Let&apos;s Create
            <br />
            <em className="text-gold">Something Beautiful</em>
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 pb-28 grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* Contact info */}
        <div className="flex flex-col gap-10 pt-4">
          <div>
            <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-5">
              Studio Info
            </p>
            <div className="flex flex-col gap-4">
              <div>
                <p className="font-accent text-[9px] tracking-widest uppercase text-muted mb-1">
                  Email
                </p>
                <a
                  href="mailto:info@clixmediagroup.com"
                  className="font-sans text-base text-text hover:text-gold transition-colors duration-300"
                >
                  info@clixmediagroup.com
                </a>
              </div>
              <div>
                <p className="font-accent text-[9px] tracking-widest uppercase text-muted mb-1">
                  Location
                </p>
                <p className="font-sans text-base text-text">New York City, NY</p>
              </div>
              <div>
                <p className="font-accent text-[9px] tracking-widest uppercase text-muted mb-1">
                  Coverage
                </p>
                <p className="font-sans text-base text-text">
                  NYC · Brooklyn · Manhattan · Bronx · NJ · Worldwide
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-5">
              Response Time
            </p>
            <p className="font-sans text-sm text-muted leading-relaxed">
              We typically respond to all inquiries within 24–48 hours. For urgent bookings or time-sensitive
              requests, please mention it in your message.
            </p>
          </div>

          <div>
            <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-5">
              Follow Our Work
            </p>
            <div className="flex gap-5">
              {[
                { label: 'Instagram', href: 'https://instagram.com/clixmediagroup' },
                { label: 'TikTok', href: 'https://tiktok.com/@clixmediagroup' },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-accent text-[10px] tracking-widest uppercase text-muted hover:text-gold transition-colors duration-300 border-b border-muted/20 pb-1 hover:border-gold"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Booking form */}
        <ContactForm />
      </div>
    </div>
  )
}
