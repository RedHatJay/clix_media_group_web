'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Link from 'next/link'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const stats = [
  { value: 8, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Sessions Captured' },
  { value: 100, suffix: '%', label: 'Client Satisfaction' },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const triggerRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = triggerRef.current
    if (!el) return

    const obj = { val: 0 }
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: value,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => setCount(Math.round(obj.val)),
        })
      },
    })

    return () => st.kill()
  }, [value])

  return (
    <span ref={triggerRef}>
      {count}
      {suffix}
    </span>
  )
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-image', {
        opacity: 0,
        x: -50,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-image',
          start: 'top 75%',
        },
      })
      gsap.from('.about-text > *', {
        opacity: 0,
        x: 50,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-text',
          start: 'top 75%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-28 bg-surface"
      aria-label="About Clix Media Group"
      itemScope
      itemType="https://schema.org/Organization"
    >
      <meta itemProp="name" content="Clix Media Group" />
      <meta itemProp="url" content="https://clixmediagroup.com" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image */}
        <div className="about-image relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=900&q=80"
            alt="Clix Media Group photographer crafting a cinematic shot on location in New York City"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-bg/15 to-transparent" />
          {/* Gold frame accent */}
          <div className="absolute bottom-0 left-0 w-16 h-px bg-gold" />
          <div className="absolute bottom-0 left-0 w-px h-16 bg-gold" />
        </div>

        {/* Text */}
        <div className="about-text flex flex-col gap-6">
          <p className="font-accent text-[10px] tracking-widest uppercase text-gold">Our Story</p>
          <h2
            className="font-display font-light text-text leading-tight"
            style={{ fontSize: 'clamp(2rem,5vw,3.5rem)' }}
          >
            Crafting moments
            <br />
            into <em>forever</em>.
          </h2>
          <p className="font-sans text-base text-muted leading-relaxed" itemProp="description">
            Based in New York City, Clix Media Group is a full-service photography and videography
            studio built on one belief: every image should feel as alive as the moment it captured.
          </p>
          <p className="font-sans text-base text-muted leading-relaxed">
            From intimate maternity sessions in Brooklyn to grand wedding celebrations in Manhattan,
            we bring a cinematic eye and genuine human connection to every shoot.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
            {stats.map(({ value, suffix, label }) => (
              <div key={label}>
                <p className="font-display text-3xl md:text-4xl font-bold text-gold">
                  <AnimatedCounter value={value} suffix={suffix} />
                </p>
                <p className="font-accent text-[9px] tracking-widest uppercase text-muted mt-1">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="self-start font-accent text-[10px] tracking-widest uppercase text-gold border-b border-gold/40 pb-1 hover:border-gold transition-colors duration-300 mt-2"
          >
            Our Full Story →
          </Link>
        </div>
      </div>
    </section>
  )
}
