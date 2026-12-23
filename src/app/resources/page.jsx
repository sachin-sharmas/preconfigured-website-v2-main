import PlatformHero from '@/components/sections/PlatformHero.jsx'
import ResourceGrid from '@/components/sections/ResourceGrid.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import { HERO, LATEST } from '@/content/resources.js'

export const metadata = {
  title: 'Resources',
  description: 'Ideas and events for front office leaders.',
}

// The hero image is Figma's full composite (photo + wash + white fade baked in), so no CSS overlays (the Platform pattern).
const HERO_LAYERS = {
  photoBox: 'inset-0',
  photo: 'object-cover object-left xl:object-top',
  photoSizes: '100vw',
  shade: 'hidden',
  wash: 'hidden',
  fade: 'hidden',
}

/**
 * Resources — Figma frame 2909:2690 "Resources" (1440×3011, "30 Nov - New look"): the light photo hero,
 * "Latest from Preconfigured" (filter pills + event / blog cards linking to /resources/<slug>), then the CTA
 * banner on the New dark gradient. Copy and the list of posts / events live in content/resources.js.
 */
export default function ResourcesPage() {
  return (
    <>
      <PlatformHero title={HERO.title} accent={HERO.accent} image={HERO.image} mobileImage={HERO.mobileImage} alt={HERO.alt} layers={HERO_LAYERS} titleWidth="max-w-[894px]" />
      <main>
        <ResourceGrid title={LATEST.title} filters={LATEST.filters} items={LATEST.items} />
        <CtaBanner background="bg-night-gradient" />
      </main>
    </>
  )
}
