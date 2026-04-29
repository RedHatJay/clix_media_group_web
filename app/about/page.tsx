import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About | NYC Photography & Videography Studio',
  description:
    'Meet Clix Media Group — an NYC-based photography and videography studio dedicated to cinematic storytelling. Learn about our approach, values, and the team behind the lens.',
  alternates: { canonical: 'https://clixmediagroup.com/about' },
}

const values = [
  {
    title: 'Cinematic Eye',
    description:
      'We approach every session like a director approaches a film — with intention, mood, and a deliberate use of light and composition.',
  },
  {
    title: 'Human Connection',
    description:
      'The best images come from genuine moments. We invest in knowing you so the camera catches the real you, not a performance.',
  },
  {
    title: 'Relentless Quality',
    description:
      'Every image we deliver is one we would hang on our own wall. We do not cut corners on editing, color, or craft.',
  },
  {
    title: 'Your Story First',
    description:
      'This is your session, your day, your legacy. We listen first, then create — because no two stories are the same.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <div className="relative pt-40 pb-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_30%,rgba(201,169,98,0.06),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-4">
            Our Story
          </p>
          <h1
            className="font-display font-light text-text max-w-3xl"
            style={{ fontSize: 'clamp(2.5rem,7vw,5rem)' }}
          >
            Behind Every
            <br />
            <em className="text-gold">Great Image</em>
          </h1>
        </div>
      </div>

      {/* Brand story */}
      <section className="py-24 px-6 bg-bg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=900&q=80"
              alt="Clix Media Group photographer working on location in New York City"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            <div className="absolute bottom-0 left-0 w-16 h-px bg-gold" />
            <div className="absolute bottom-0 left-0 w-px h-16 bg-gold" />
          </div>

          <div className="flex flex-col gap-6 pt-4">
            <p className="font-sans text-base text-muted leading-relaxed">
              Clix Media Group was born from a single conviction: that a photograph should do more than
              document — it should transport you back to the feeling of the moment the shutter clicked.
            </p>
            <p className="font-sans text-base text-muted leading-relaxed">
              We started in New York City, where every block tells a different story. That energy — the
              urgency, the diversity, the light between buildings at golden hour — shaped how we see the
              world through a lens.
            </p>
            <p className="font-sans text-base text-muted leading-relaxed">
              Today, Clix Media Group serves couples, families, entrepreneurs, and brands across NYC,
              the Tri-State area, and beyond. Every project — from an intimate maternity session in
              Brooklyn to a national commercial campaign — gets the same complete creative investment.
            </p>
            <p className="font-sans text-base text-muted leading-relaxed">
              We are storytellers first. The camera is just how we tell them.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border mt-2">
              {[
                { v: '8+', l: 'Years' },
                { v: '500+', l: 'Sessions' },
                { v: 'NYC', l: 'Based' },
              ].map(({ v, l }) => (
                <div key={l}>
                  <p className="font-display text-3xl font-bold text-gold">{v}</p>
                  <p className="font-accent text-[9px] tracking-widest uppercase text-muted mt-1">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-3">
              How We Work
            </p>
            <h2
              className="font-display font-light text-text"
              style={{ fontSize: 'clamp(2rem,5vw,3.5rem)' }}
            >
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border">
            {values.map(({ title, description }) => (
              <div key={title} className="bg-surface p-10">
                <div className="w-8 h-px bg-gold mb-6" />
                <h3 className="font-display text-2xl font-light text-text mb-3">{title}</h3>
                <p className="font-sans text-sm text-muted leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serving area */}
      <section className="py-24 px-6 bg-bg">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-3">
            Coverage Area
          </p>
          <h2
            className="font-display font-light text-text mb-6"
            style={{ fontSize: 'clamp(2rem,5vw,3.5rem)' }}
          >
            Proudly Serving NYC
            <br />
            <em>& Beyond</em>
          </h2>
          <p className="font-sans text-base text-muted max-w-xl mx-auto leading-relaxed mb-10">
            Based in New York City with clients across Brooklyn, Manhattan, The Bronx, Queens, Staten
            Island, New Jersey, and Long Island. Available for destination photography worldwide.
          </p>
          <Link
            href="/contact"
            className="font-accent text-[11px] tracking-widest uppercase px-10 py-4 bg-gold text-bg hover:bg-gold-light transition-colors duration-300"
          >
            Start Your Story
          </Link>
        </div>
      </section>
    </div>
  )
}
