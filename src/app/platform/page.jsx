import PlatformHero, { COMPOSITE_LAYERS } from '@/components/sections/PlatformHero.jsx'
import PlatformFeatures from '@/components/sections/PlatformFeatures.jsx'
import PlatformSecurity from '@/components/sections/PlatformSecurity.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import { HERO, ENTERPRISE, SECURITY } from '@/content/platform.js'

export const metadata = {
  title: 'Platform',
  description: 'Built for the enterprise. Proven in the field.',
}

// Figma frame 2909:2297 "Platform" (1440×2563)
export default function PlatformPage() {
  return (
    <>
      <PlatformHero title={HERO.title} accent={HERO.accent} image={HERO.image} mobileImage={HERO.mobileImage} alt={HERO.alt} layers={COMPOSITE_LAYERS} edge={HERO.edge} titleWidth="max-w-[796px] lg:max-w-[871px]" />
      <main>
        <PlatformFeatures title={ENTERPRISE.title} items={ENTERPRISE.items} image={ENTERPRISE.image} alt={ENTERPRISE.alt} />
        <PlatformSecurity title={SECURITY.title} badges={SECURITY.badges} items={SECURITY.items} />
        <CtaBanner />
      </main>
    </>
  )
}
