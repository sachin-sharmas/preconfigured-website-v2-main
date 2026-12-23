import PlatformHero from '@/components/sections/PlatformHero.jsx'
import LogoStrip from '@/components/sections/LogoStrip.jsx'
import CaseStudies from '@/components/sections/CaseStudies.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import { HERO, STORIES_HEADING } from '@/content/customers.js'

export const metadata = {
  title: 'Customers',
  description: 'Deployed in the real world. Field tested in complex manufacturing operations with mission critical stakes.',
}

// The hero image is Figma's full composite (photo + wash + white fade baked in), so no CSS overlays;
// phones get a white fade from the bottom so the title stays readable over the dark lower part of the photo.
const HERO_LAYERS = {
  photoBox: 'inset-0',
  photo: 'object-cover object-[72%_center] md:object-left xl:object-top',
  photoSizes: '100vw',
  shade: 'hidden',
  wash: 'hidden',
  fade: 'inset-0 max-md:bg-[linear-gradient(to_top,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.85)_40%,rgba(255,255,255,0.2)_75%,rgba(255,255,255,0)_100%)]',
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
        layers={HERO_LAYERS}
        titleWidth="max-w-[613px]"
      />
      <main>
        <LogoStrip />
        <CaseStudies title={STORIES_HEADING} intro={null} />
        <CtaBanner />
      </main>
    </>
  )
}
