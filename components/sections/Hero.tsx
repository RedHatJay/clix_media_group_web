'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const CLIX = ['C', 'L', 'I', 'X']

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const dividerRef = useRef<HTMLDivElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 })

      tl.from('.clix-letter', {
        opacity: 0,
        y: 80,
        duration: 1.4,
        stagger: 0.1,
        ease: 'power4.out',
      })
        .from(
          dividerRef.current,
          { scaleX: 0, duration: 1, ease: 'power3.inOut', transformOrigin: 'left' },
          '-=0.6'
        )
        .from(
          '.media-word',
          { opacity: 0, y: 16, duration: 0.9, stagger: 0.14, ease: 'power3.out' },
          '-=0.6'
        )
        .from(
          taglineRef.current,
          { opacity: 0, y: 24, duration: 1.1, ease: 'power3.out' },
          '-=0.5'
        )
        .from(
          ctaRef.current,
          { opacity: 0, y: 16, duration: 0.9, ease: 'power3.out' },
          '-=0.7'
        )
        .from(
          scrollRef.current,
          { opacity: 0, y: -12, duration: 0.8, ease: 'power3.out' },
          '-=0.4'
        )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-bg"
      aria-label="Clix Media Group — NYC Photography and Videography Studio"
    >
      {/* Cinematic radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(201,169,98,0.07),transparent)] pointer-events-none" />

      {/* Horizontal lines — cinematic letterbox feel */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* Logo lockup */}
      <div className="relative z-10 flex flex-col items-center px-6">
        {/* CLIX letters */}
        <div className="flex items-end overflow-hidden">
          {CLIX.map((letter, i) => (
            <span
              key={i}
              className="clix-letter font-display font-bold leading-none text-gold select-none"
              style={{
                fontSize: 'clamp(5.5rem, 20vw, 15rem)',
                letterSpacing: '0.06em',
                display: 'inline-block',
              }}
            >
              {letter}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div
          ref={dividerRef}
          className="w-full h-px my-3"
          style={{
            background: 'linear-gradient(to right, transparent, #c9a962 20%, #c9a962 80%, transparent)',
            opacity: 0.55,
          }}
        />

        {/* MEDIA GROUP */}
        <div className="flex gap-5 overflow-hidden">
          {['MEDIA', 'GROUP'].map((word, i) => (
            <span
              key={i}
              className="media-word font-accent font-light uppercase text-gold/80"
              style={{
                fontSize: 'clamp(0.65rem, 2.5vw, 1.05rem)',
                letterSpacing: '0.55em',
              }}
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* Tagline */}
      <p
        ref={taglineRef}
        className="relative z-10 mt-10 font-display italic text-text/55 text-center px-6"
        style={{ fontSize: 'clamp(1rem, 2.5vw, 1.5rem)' }}
      >
        We don&apos;t take photos. We tell stories.
      </p>

      {/* CTA buttons */}
      <div ref={ctaRef} className="relative z-10 mt-10 flex gap-4 flex-wrap justify-center px-6">
        <a
          href="/contact"
          className="font-accent text-[11px] tracking-widest uppercase px-8 py-3 bg-gold text-bg hover:bg-gold-light transition-colors duration-300"
        >
          Book a Session
        </a>
        <a
          href="/work"
          className="font-accent text-[11px] tracking-widest uppercase px-8 py-3 border border-gold/50 text-gold hover:border-gold transition-colors duration-300"
        >
          View Our Work
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-accent text-[9px] tracking-widest uppercase text-muted">Scroll</span>
        <div className="w-px h-14 bg-gradient-to-b from-gold/60 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
