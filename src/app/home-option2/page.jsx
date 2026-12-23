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
 * Home option 2 — a copy of the home page (app/page.jsx) whose "forward deployed platform" section uses the
 * stacked layout (Figma 3543:1447: two cards beside one tall card). Keep the other sections in step with the home page.
 * Header and Footer come from the root layout.
 */
export default function HomeOption2Page() {
  return (
    <>
      <Hero />
      <main>
        <LogoStrip />
        <CaseStudies />
        <Suspense fallback={null}>
          <HomeShowcase layout="stacked" />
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
