'use client'

import Image from 'next/image'
import Link from 'next/link'

const works = [
  {
    id: 1,
    title: 'Rooftop Wedding',
    category: 'Weddings',
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    alt: 'Elegant NYC rooftop wedding ceremony with Manhattan skyline',
  },
  {
    id: 2,
    title: 'Brand Campaign',
    category: 'Commercial',
    src: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&q=80',
    alt: 'Professional commercial brand photography with dramatic studio lighting',
  },
  {
    id: 3,
    title: 'Golden Hour Portrait',
    category: 'Portraits',
    src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
    alt: 'Golden hour portrait photography session in New York City',
  },
  {
    id: 4,
    title: 'Maternity Story',
    category: 'Maternity',
    src: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80',
    alt: 'Intimate maternity photography session in soft natural light',
  },
  {
    id: 5,
    title: 'Wedding Cinema',
    category: 'Weddings',
    src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800&q=80',
    alt: 'Cinematic wedding photography with dramatic composition and bokeh',
  },
]

export default function FeaturedWork() {
  return (
    <section className="py-28 bg-bg overflow-hidden" aria-label="Featured photography and videography portfolio">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-12 flex items-end justify-between">
        <div>
          <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-3">Portfolio</p>
          <h2
            className="font-display font-light text-text"
            style={{ fontSize: 'clamp(2rem,6vw,4rem)' }}
          >
            Selected
            <br />
            <em>Works</em>
          </h2>
        </div>
        <Link
          href="/work"
          className="hidden md:flex items-center gap-3 font-accent text-[10px] tracking-widest uppercase text-muted hover:text-gold transition-colors duration-300"
        >
          View All Work
          <div className="h-px w-8 bg-current transition-all duration-300" />
        </Link>
      </div>

      {/* Horizontal scroll strip */}
      <div
        className="flex gap-3 px-6 overflow-x-auto no-scrollbar pb-2"
      >
        {works.map(({ id, title, category, src, alt }) => (
          <Link
            key={id}
            href="/work"
            className="group flex-none relative overflow-hidden bg-surface"
            style={{ width: 'clamp(240px, 28vw, 380px)', aspectRatio: '3/4' }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              sizes="(max-width: 768px) 70vw, 28vw"
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg/85 via-bg/10 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
            {/* Content */}
            <div className="absolute bottom-0 left-0 p-6 translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
              <p className="font-accent text-[9px] tracking-widest uppercase text-gold mb-1">{category}</p>
              <h3 className="font-display text-xl font-light text-text">{title}</h3>
            </div>
            {/* Gold corner accent on hover */}
            <div className="absolute top-0 right-0 w-0 h-0 group-hover:w-12 group-hover:h-12 transition-all duration-500 overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-px bg-gold origin-right" />
              <div className="absolute top-0 right-0 w-px h-20 bg-gold origin-top" />
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 px-6 md:hidden">
        <Link
          href="/work"
          className="font-accent text-[10px] tracking-widest uppercase text-muted hover:text-gold transition-colors duration-300"
        >
          View All Work →
        </Link>
      </div>
    </section>
  )
}
