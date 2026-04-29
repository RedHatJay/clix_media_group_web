'use client'

import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let expanded = false
    let rafId: number

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`
    }

    const onEnter = () => {
      if (!expanded) {
        expanded = true
        ring.style.width = '56px'
        ring.style.height = '56px'
        ring.style.opacity = '0.8'
        ring.style.borderColor = 'var(--gold)'
      }
    }

    const onLeave = () => {
      expanded = false
      ring.style.width = '40px'
      ring.style.height = '40px'
      ring.style.opacity = '0.35'
    }

    document.addEventListener('mousemove', onMove, { passive: true })
    document.querySelectorAll('a, button, [role="button"]').forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.1
      ringY += (mouseY - ringY) * 0.1
      ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`
      rafId = requestAnimationFrame(animateRing)
    }
    rafId = requestAnimationFrame(animateRing)

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-gold rounded-full pointer-events-none z-[99999]"
        style={{ willChange: 'transform' }}
      />
      {/* Ring (lagging) */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 border border-gold rounded-full pointer-events-none z-[99998] transition-all duration-300"
        style={{ willChange: 'transform', opacity: 0.35 }}
      />
    </>
  )
}
