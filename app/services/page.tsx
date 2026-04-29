import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Services | Wedding, Portrait & Commercial Photography',
  description:
    'Explore Clix Media Group services: NYC wedding photography & videography, maternity portraits, commercial brand campaigns. All services tailored to your story.',
  alternates: { canonical: 'https://clixmediagroup.com/services' },
}

const services = [
  {
    id: 'weddings',
    number: '01',
    title: 'Wedding Photography & Film',
    subtitle: 'NYC Wedding Photographer',
    description:
      "Your wedding day is a once-in-a-lifetime event. We approach it like a film director approaches a feature — every detail, every emotion, every fleeting second captured with intention. Our wedding coverage combines photojournalistic instincts with cinematic artistry to deliver a complete story you'll relive for decades.",
    includes: [
      'Full-day coverage (8–12 hours)',
      'Engagement session',
      'Second photographer',
      'Cinematic highlight film (3–5 min)',
      'Online gallery delivery',
      'Print release included',
    ],
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80',
    alt: 'Cinematic NYC rooftop wedding ceremony photography',
  },
  {
    id: 'commercial',
    number: '02',
    title: 'Commercial & Brand',
    subtitle: 'NYC Commercial Videography & Photography',
    description:
      'Your brand has a story. We make it impossible to ignore. From product launches to brand films to executive portraits, we create content that elevates your visual identity and drives real results. Our commercial work combines strategic thinking with stunning execution.',
    includes: [
      'Creative concept development',
      'Location or studio scouting',
      'Art direction & styling',
      'Photo and/or video deliverables',
      'Social media asset packages',
      'Commercial use licensing',
    ],
    src: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=900&q=80',
    alt: 'Professional commercial brand photography for NYC business',
  },
  {
    id: 'portraits',
    number: '03',
    title: 'Portraits & Maternity',
    subtitle: 'NYC Portrait & Maternity Photographer',
    description:
      'Some moments deserve to live forever on your wall. Our portrait and maternity sessions are intimate, unhurried, and completely tailored to you. We find the perfect light, the perfect setting, and draw out the authentic you — the version that deserves to be preserved beautifully.',
    includes: [
      '1–2 hour session',
      'Location consultation',
      'Outfit change guidance',
      'Online gallery delivery',
      'Print ordering available',
      'Newborn sessions available',
    ],
    src: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=900&q=80',
    alt: 'Beautiful maternity portrait photography with natural light',
  },
]

const schemaServices = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Photography & Videography Services',
  itemListElement: services.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: s.title,
      description: s.description,
      provider: {
        '@type': 'LocalBusiness',
        name: 'Clix Media Group',
        url: 'https://clixmediagroup.com',
      },
      areaServed: 'New York City',
    },
  })),
}

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaServices) }}
      />

      <div className="min-h-screen bg-bg">
        {/* Hero */}
        <div className="pt-40 pb-20 px-6 text-center relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_30%,rgba(201,169,98,0.06),transparent)]" />
          <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-4 relative z-10">
            What We Offer
          </p>
          <h1
            className="font-display font-light text-text relative z-10"
            style={{ fontSize: 'clamp(2.5rem,7vw,5rem)' }}
          >
            Services Built for
            <br />
            <em className="text-gold">Your Story</em>
          </h1>
        </div>

        {/* Service sections */}
        {services.map(({ id, number, title, subtitle, description, includes, src, alt }, i) => (
          <section
            key={id}
            id={id}
            className={`py-24 px-6 ${i % 2 === 0 ? 'bg-bg' : 'bg-surface'}`}
            aria-label={title}
          >
            <div
              className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                i % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image — alternates side */}
              <div
                className={`relative aspect-[4/5] overflow-hidden ${i % 2 === 1 ? 'lg:order-2' : ''}`}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-bg/10 to-transparent" />
              </div>

              {/* Text */}
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <p className="font-accent text-[10px] tracking-widest uppercase text-muted mb-2">
                  {number}
                </p>
                <h2
                  className="font-display font-light text-text mb-1"
                  style={{ fontSize: 'clamp(1.8rem,4vw,3rem)' }}
                >
                  {title}
                </h2>
                <p className="font-accent text-[9px] tracking-widest uppercase text-gold mb-6">
                  {subtitle}
                </p>
                <p className="font-sans text-base text-muted leading-relaxed mb-8">{description}</p>

                <div className="mb-8">
                  <p className="font-accent text-[9px] tracking-widest uppercase text-muted mb-4">
                    Includes
                  </p>
                  <ul className="flex flex-col gap-2">
                    {includes.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="w-4 h-px bg-gold flex-none" />
                        <span className="font-sans text-sm text-text/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className="inline-block font-accent text-[11px] tracking-widest uppercase px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-bg transition-all duration-300"
                >
                  Inquire Now
                </Link>
              </div>
            </div>
          </section>
        ))}

        {/* FAQ for SEO / AI search */}
        <section className="py-24 px-6 bg-bg" aria-label="Frequently asked questions">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'How far in advance should I book a wedding photographer?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'We recommend booking 9–12 months in advance for wedding dates, especially for peak season (May–October). Contact us to check availability for your date.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Do you travel outside of NYC for weddings and shoots?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Yes — we are based in New York City but available for travel worldwide. Travel fees may apply for destinations outside the Tri-State area.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'How long does it take to receive my photos?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Portrait and maternity galleries are typically delivered within 2–3 weeks. Wedding galleries are delivered within 6–8 weeks. Rush delivery is available upon request.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is included in your wedding photography packages?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Our wedding packages include full-day coverage, an engagement session, a second photographer, a cinematic highlight film, an online gallery, and a print release. Custom packages are available.',
                    },
                  },
                ],
              }),
            }}
          />

          <div className="max-w-3xl mx-auto">
            <h2
              className="font-display font-light text-text mb-14"
              style={{ fontSize: 'clamp(2rem,5vw,3.5rem)' }}
            >
              Frequently Asked
              <br />
              <em>Questions</em>
            </h2>

            <div className="flex flex-col divide-y divide-border">
              {[
                {
                  q: 'How far in advance should I book?',
                  a: 'We recommend 9–12 months in advance for weddings, especially for peak season (May–October). Portrait and maternity sessions can be booked 4–8 weeks ahead.',
                },
                {
                  q: 'Do you travel outside NYC?',
                  a: 'Absolutely. We are based in New York City but available for travel worldwide. Travel fees apply for destinations outside the Tri-State area.',
                },
                {
                  q: 'How long until I receive my photos?',
                  a: 'Portrait sessions are delivered in 2–3 weeks. Wedding galleries take 6–8 weeks. Rush delivery available upon request.',
                },
                {
                  q: 'What is your payment policy?',
                  a: 'We require a 30% retainer to hold your date, with the balance due 2 weeks before your session. We accept all major cards and bank transfer.',
                },
              ].map(({ q, a }) => (
                <div key={q} className="py-7">
                  <p className="font-display text-xl font-light text-text mb-3">{q}</p>
                  <p className="font-sans text-sm text-muted leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
