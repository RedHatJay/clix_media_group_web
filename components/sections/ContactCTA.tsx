'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ContactCTA() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-inner > *', {
        opacity: 0,
        y: 50,
        duration: 1.1,
        stagger: 0.14,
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
      className="relative py-40 px-6 bg-surface overflow-hidden"
      aria-label="Book a photography session"
    >
      {/* Ambient gold glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,rgba(201,169,98,0.09),transparent)] pointer-events-none" />
      {/* Top edge line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

      <div className="cta-inner relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
        <p className="font-accent text-[10px] tracking-widest uppercase text-gold">
          Ready to Begin?
        </p>
        <h2
          className="font-display font-light text-text leading-tight"
          style={{ fontSize: 'clamp(2.5rem,7vw,5rem)' }}
        >
          Let&apos;s tell your
          <br />
          <em className="text-gold">story together</em>.
        </h2>
        <p className="font-sans text-base text-muted max-w-md leading-relaxed">
          Serving NYC, Brooklyn, Manhattan, The Bronx, New Jersey, and beyond. Available for travel
          worldwide.
        </p>
        <div className="flex flex-wrap gap-4 justify-center mt-4">
          <Link
            href="/contact"
            className="font-accent text-[11px] tracking-widest uppercase px-10 py-4 bg-gold text-bg hover:bg-gold-light transition-colors duration-300"
          >
            Book Your Session
          </Link>
          <Link
            href="/work"
            className="font-accent text-[11px] tracking-widest uppercase px-10 py-4 border border-border text-muted hover:border-gold/50 hover:text-text transition-all duration-300"
          >
            Browse Portfolio
          </Link>
        </div>
      </div>
    </section>
  )
}
