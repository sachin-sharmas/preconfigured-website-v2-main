import PlatformHero, { COMPOSITE_LAYERS } from '@/components/sections/PlatformHero.jsx'
import ResourceGrid from '@/components/sections/ResourceGrid.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import { HERO, LATEST } from '@/content/resources.js'

export const metadata = {
  title: 'Resources',
  description: 'Ideas and events for front office leaders.',
}

/**
 * Resources — Figma frame 2909:2690 "Resources" (1440×3011, "30 Nov - New look"): the light photo hero,
 * "Latest from Preconfigured" (filter pills + event / blog cards linking to /resources/<slug>), then the CTA
 * banner on the New dark gradient. Copy and the list of posts / events live in content/resources.js.
 */
export default function ResourcesPage() {
  return (
    <>
      <PlatformHero title={HERO.title} accent={HERO.accent} image={HERO.image} mobileImage={HERO.mobileImage} alt={HERO.alt} layers={COMPOSITE_LAYERS} edge={HERO.edge} titleWidth="max-w-[894px] lg:max-w-[978px]" />
      <main>
        <ResourceGrid title={LATEST.title} filters={LATEST.filters} items={LATEST.items} />
        <CtaBanner background="bg-night-gradient" />
      </main>
    </>
  )
}
