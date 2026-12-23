import PlatformHero, { COMPOSITE_LAYERS } from '@/components/sections/PlatformHero.jsx'
import StoryText from '@/components/sections/StoryText.jsx'
import TextImageSplit from '@/components/sections/TextImageSplit.jsx'
import FeatureCards from '@/components/sections/FeatureCards.jsx'
import BackersGrid from '@/components/sections/BackersGrid.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import AiPipeline from '@/components/illustrations/AiPipeline.jsx'
import IndustryWeb from '@/components/illustrations/IndustryWeb.jsx'
import SystemsSync from '@/components/illustrations/SystemsSync.jsx'
import BottleneckShift from '@/components/illustrations/BottleneckShift.jsx'
import { HERO, STORY, FOUNDERS, EXPERTS, BACKERS } from '@/content/about.js'

export const metadata = {
  title: 'About Us',
  description: 'Our story starts on the factory floor.',
}

const EXPERT_MEDIA = { ai: <AiPipeline />, manufacturing: <IndustryWeb />, systems: <SystemsSync /> }

/**
 * About — Figma frame 2909:1598 "About us" (1440×3789, section "30 Nov - New look"): the light photo hero,
 * "Why we started Preconfigured" (StoryText), "Built by people who grew up in manufacturing" (TextImageSplit on the
 * New dark gradient), "Built by experts…" (FeatureCards with three illustrations), "Backed by the best" (BackersGrid),
 * then the CTA banner on the New dark gradient. Header and Footer come from the root layout; copy lives in content/about.js.
 */
export default function AboutPage() {
  return (
    <>
      <PlatformHero title={HERO.title} accent={HERO.accent} image={HERO.image} mobileImage={HERO.mobileImage} alt={HERO.alt} layers={COMPOSITE_LAYERS} edge={HERO.edge} titleWidth="max-w-[1064px]" />
      <main>
        <StoryText title={STORY.title} paragraphs={STORY.paragraphs} media={<BottleneckShift />} />
        <TextImageSplit tone="night" title={FOUNDERS.title} body={FOUNDERS.body} image={FOUNDERS.image} alt={FOUNDERS.alt} />
        <FeatureCards title={EXPERTS.title} intro={EXPERTS.intro} gap="lg" items={EXPERTS.items.map((item) => ({ ...item, media: EXPERT_MEDIA[item.id], artScale: 0.95 }))} />
        <BackersGrid title={BACKERS.title} intro={BACKERS.intro} logos={BACKERS.logos} people={BACKERS.people} />
        <CtaBanner background="bg-night-gradient" />
      </main>
    </>
  )
}
