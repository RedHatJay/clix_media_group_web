'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const testimonials = [
  {
    quote:
      "Clix Media Group didn't just photograph our wedding — they captured the feeling of the entire day in a way I didn't think was possible. Every photo tells a story.",
    name: 'Sarah & Marcus',
    service: 'Wedding Photography',
    location: 'Brooklyn, NY',
    rating: 5,
  },
  {
    quote:
      'The brand campaign they shot for us tripled our engagement on social. The visuals are stunning and perfectly captured who we are as a company.',
    name: 'Jordan T.',
    service: 'Commercial Photography',
    location: 'Manhattan, NY',
    rating: 5,
  },
  {
    quote:
      'My maternity photos are breathtaking. They made me feel so comfortable and the golden-hour session was absolutely magical. I will treasure these forever.',
    name: 'Amara J.',
    service: 'Maternity Photography',
    location: 'The Bronx, NY',
    rating: 5,
  },
]

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonial-card', {
        opacity: 0,
        y: 60,
        duration: 1.1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-28 px-6 bg-bg"
      aria-label="Client testimonials and reviews"
      itemScope
      itemType="https://schema.org/ItemList"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-3">
            Client Love
          </p>
          <h2
            className="font-display font-light text-text"
            style={{ fontSize: 'clamp(2rem,6vw,4rem)' }}
          >
            Stories from
            <br />
            <em>our clients</em>.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map(({ quote, name, service, location, rating }, i) => (
            <article
              key={name}
              className="testimonial-card flex flex-col gap-5 bg-surface border border-border p-8 hover:border-gold/30 transition-colors duration-500"
              itemScope
              itemType="https://schema.org/Review"
              itemProp="itemListElement"
            >
              <meta itemProp="position" content={String(i + 1)} />
              {/* Stars */}
              <div className="flex gap-1" aria-label={`${rating} out of 5 stars`} itemProp="reviewRating" itemScope itemType="https://schema.org/Rating">
                <meta itemProp="ratingValue" content={String(rating)} />
                <meta itemProp="bestRating" content="5" />
                {Array.from({ length: rating }).map((_, j) => (
                  <span key={j} className="text-gold text-sm" aria-hidden="true">★</span>
                ))}
              </div>

              {/* Opening quote mark */}
              <span className="font-display text-5xl text-gold/25 leading-none select-none -mb-3">
                &ldquo;
              </span>

              <p
                className="font-display text-lg font-light text-text/80 leading-relaxed italic"
                itemProp="reviewBody"
              >
                {quote}
              </p>

              <div className="mt-auto pt-5 border-t border-border">
                <p className="font-sans text-sm font-medium text-text" itemProp="author" itemScope itemType="https://schema.org/Person">
                  <span itemProp="name">{name}</span>
                </p>
                <p className="font-accent text-[9px] tracking-widest uppercase text-gold mt-1">
                  {service}
                </p>
                <p className="font-sans text-xs text-muted">{location}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
