import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Portfolio | Photography & Videography Work',
  description:
    'Browse the Clix Media Group portfolio — wedding photography, maternity sessions, commercial campaigns, and portrait work across New York City.',
  alternates: { canonical: 'https://clixmediagroup.com/work' },
}

const portfolio = [
  {
    id: 1,
    title: 'Rooftop Wedding',
    category: 'Weddings',
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80',
    alt: 'Elegant NYC rooftop wedding ceremony with Manhattan skyline',
  },
  {
    id: 2,
    title: 'Brand Campaign',
    category: 'Commercial',
    src: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=900&q=80',
    alt: 'Professional commercial brand photography with dramatic studio lighting',
  },
  {
    id: 3,
    title: 'Golden Hour Portrait',
    category: 'Portraits',
    src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=900&q=80',
    alt: 'Golden hour portrait photography session in New York City',
  },
  {
    id: 4,
    title: 'Maternity Story',
    category: 'Maternity',
    src: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=900&q=80',
    alt: 'Intimate maternity photography in soft natural light',
  },
  {
    id: 5,
    title: 'Wedding Cinema',
    category: 'Weddings',
    src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900&q=80',
    alt: 'Cinematic wedding photography with dramatic composition',
  },
  {
    id: 6,
    title: 'Studio Portraits',
    category: 'Portraits',
    src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&q=80',
    alt: 'Professional studio portrait photography with controlled lighting',
  },
  {
    id: 7,
    title: 'Outdoor Ceremony',
    category: 'Weddings',
    src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=900&q=80',
    alt: 'Outdoor wedding ceremony in lush garden setting',
  },
  {
    id: 8,
    title: 'Product Campaign',
    category: 'Commercial',
    src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=80',
    alt: 'Luxury product photography for commercial campaign',
  },
  {
    id: 9,
    title: 'New Beginnings',
    category: 'Maternity',
    src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900&q=80',
    alt: 'Serene maternity portrait with soft natural window light',
  },
]

const categories = ['All', 'Weddings', 'Commercial', 'Portraits', 'Maternity']

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-bg pt-28 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Page header */}
        <div className="mb-16">
          <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-3">
            Our Work
          </p>
          <h1
            className="font-display font-light text-text"
            style={{ fontSize: 'clamp(2.5rem,7vw,5rem)' }}
          >
            Portfolio
          </h1>
        </div>

        {/* Category filter (visual only — server component) */}
        <div className="flex flex-wrap gap-3 mb-14">
          {categories.map((cat) => (
            <span
              key={cat}
              className={`font-accent text-[10px] tracking-widest uppercase px-5 py-2 border transition-colors duration-300 ${
                cat === 'All'
                  ? 'border-gold text-gold bg-gold/5'
                  : 'border-border text-muted hover:border-gold/40 hover:text-text'
              }`}
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {portfolio.map(({ id, title, category, src, alt }, i) => (
            <div
              key={id}
              className="group relative overflow-hidden bg-surface"
              style={{ aspectRatio: i % 3 === 1 ? '3/4' : '4/5' }}
            >
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                loading={i < 3 ? 'eager' : 'lazy'}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="font-accent text-[9px] tracking-widest uppercase text-gold mb-1">
                  {category}
                </p>
                <h2 className="font-display text-lg font-light text-text">{title}</h2>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <p className="font-display text-2xl font-light text-muted italic mb-8">
            Ready to create something beautiful?
          </p>
          <Link
            href="/contact"
            className="font-accent text-[11px] tracking-widest uppercase px-10 py-4 bg-gold text-bg hover:bg-gold-light transition-colors duration-300"
          >
            Book Your Session
          </Link>
        </div>
      </div>
    </div>
  )
}
