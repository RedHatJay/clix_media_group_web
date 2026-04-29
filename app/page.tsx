import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import FeaturedWork from '@/components/sections/FeaturedWork'
import About from '@/components/sections/About'
import Testimonials from '@/components/sections/Testimonials'
import ContactCTA from '@/components/sections/ContactCTA'

export const metadata: Metadata = {
  title: 'Clix Media Group | NYC Wedding, Portrait & Commercial Photographer',
  description:
    'Clix Media Group — NYC-based photography and videography studio. We specialize in weddings, maternity portraits, and commercial campaigns. Book your session today.',
  alternates: { canonical: 'https://clixmediagroup.com' },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedWork />
      <About />
      <Testimonials />
      <ContactCTA />
    </>
  )
}
