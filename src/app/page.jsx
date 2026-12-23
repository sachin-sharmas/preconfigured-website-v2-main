import { Suspense } from 'react'
import Hero from '@/components/sections/Hero.jsx'
import LogoStrip from '@/components/sections/LogoStrip.jsx'
import HomeShowcase from '@/components/sections/HomeShowcase.jsx'
import Testimonial from '@/components/sections/Testimonial.jsx'
import CaseStudies from '@/components/sections/CaseStudies.jsx'
import Workflows from '@/components/sections/Workflows.jsx'
import SystemsMap from '@/components/sections/SystemsMap.jsx'
import Industries from '@/components/sections/Industries.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'

/**
 * Home — composes the landing page sections in Figma order (frame 3316:523 "Homepage Updated").
 * Header and Footer come from the root layout.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <main>
        <LogoStrip />
        <CaseStudies />
        <Suspense fallback={null}>
          <HomeShowcase />
        </Suspense>
        <Testimonial />
        <Suspense fallback={null}>
          <Workflows />
        </Suspense>
        <SystemsMap />
        <Industries />
        <CtaBanner />
      </main>
    </>
  )
}
