'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const services = [
  {
    number: '01',
    title: 'Weddings',
    keyword: 'NYC Wedding Photography',
    description:
      'Cinematic storytelling for your most important day. We capture every tear, every laugh, every stolen glance — yours to relive forever.',
    href: '/services#weddings',
  },
  {
    number: '02',
    title: 'Commercial & Brand',
    keyword: 'NYC Commercial Videography',
    description:
      'Elevate your brand with visuals that stop the scroll. From product campaigns to corporate films, we make your vision undeniable.',
    href: '/services#commercial',
  },
  {
    number: '03',
    title: 'Portraits & Maternity',
    keyword: 'NYC Maternity & Portrait Photography',
    description:
      'Timeless portraiture and intimate maternity sessions. Because every chapter of your story deserves to be beautifully preserved.',
    href: '/services#portraits',
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        opacity: 0,
        y: 70,
        duration: 1.1,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
        },
      })
      gsap.from('.services-heading > *', {
        opacity: 0,
        y: 30,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-heading',
          start: 'top 80%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-28 px-6 bg-bg"
      aria-label="Our photography and videography services"
    >
      <div className="max-w-7xl mx-auto">
        <div className="services-heading mb-16">
          <p className="font-accent text-[10px] tracking-widest uppercase text-gold mb-3">
            What We Do
          </p>
          <h2 className="font-display font-light text-text" style={{ fontSize: 'clamp(2rem,6vw,4rem)' }}>
            Every frame,
            <br />
            <em>a story told.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {services.map(({ number, title, keyword, description, href }) => (
            <Link
              key={title}
              href={href}
              className="service-card group block bg-bg hover:bg-surface transition-colors duration-500 p-8 md:p-10"
            >
              <span className="font-accent text-[10px] text-muted tracking-widest">{number}</span>
              <h3
                className="font-display font-light text-text mt-4 mb-1 group-hover:text-gold transition-colors duration-500"
                style={{ fontSize: 'clamp(1.6rem,3.5vw,2.4rem)' }}
              >
                {title}
              </h3>
              <p className="font-accent text-[9px] tracking-widest uppercase text-gold/55 mb-5">
                {keyword}
              </p>
              <p className="font-sans text-sm text-muted leading-relaxed">{description}</p>
              <div className="mt-8 flex items-center gap-3 text-gold opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-0 group-hover:translate-x-1">
                <span className="font-accent text-[10px] tracking-widest uppercase">Explore</span>
                <div className="h-px w-6 bg-gold" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
