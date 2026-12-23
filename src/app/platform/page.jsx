import PlatformHero from '@/components/sections/PlatformHero.jsx'
import PlatformFeatures from '@/components/sections/PlatformFeatures.jsx'
import PlatformSecurity from '@/components/sections/PlatformSecurity.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import { HERO, ENTERPRISE, SECURITY } from '@/content/platform.js'

export const metadata = {
  title: 'Platform',
  description: 'Built for the enterprise. Proven in the field.',
}

// Figma frame 2909:2297 "Platform" (1440×2563)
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

export default function PlatformPage() {
  return (
    <>
      <PlatformHero title={HERO.title} accent={HERO.accent} image={HERO.image} mobileImage={HERO.mobileImage} alt={HERO.alt} layers={HERO_LAYERS} titleWidth="max-w-[796px]" />
      <main>
        <PlatformFeatures title={ENTERPRISE.title} items={ENTERPRISE.items} image={ENTERPRISE.image} alt={ENTERPRISE.alt} />
        <PlatformSecurity title={SECURITY.title} badges={SECURITY.badges} items={SECURITY.items} />
        <CtaBanner />
      </main>
    </>
  )
}
