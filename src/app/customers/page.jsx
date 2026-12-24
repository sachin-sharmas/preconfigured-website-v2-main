import PlatformHero, { COMPOSITE_LAYERS } from '@/components/sections/PlatformHero.jsx'
import LogoStrip from '@/components/sections/LogoStrip.jsx'
import CaseStudies from '@/components/sections/CaseStudies.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import { HERO, STORIES_HEADING } from '@/content/customers.js'

export const metadata = {
  title: 'Customers',
  description: 'Deployed in the real world. Field tested in complex manufacturing operations with mission critical stakes.',
}

export default function CustomersPage() {
  return (
    <>
      <PlatformHero
        title={HERO.title}
        accent={HERO.accent}
        image={HERO.image}
        mobileImage={HERO.mobileImage}
        alt={HERO.alt}
        layers={COMPOSITE_LAYERS} edge={HERO.edge}
        titleWidth="max-w-[613px] lg:max-w-[671px]"
      />
      <main>
        <LogoStrip />
        <CaseStudies title={STORIES_HEADING} intro={null} />
        <CtaBanner />
      </main>
    </>
  )
}
