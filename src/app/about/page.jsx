import PlatformHero from '@/components/sections/PlatformHero.jsx'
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

// The banner is the ready-made 1444×740 image (the Figma export plus 106px of background on top) (photo, orange → magenta wash and white fade from the left already
// baked in), so it fills the hero and the drawn shade / wash are off (the Platform pattern).
// phones: the title sits over the lower, darker part of the photo, so a white fade rises from the bottom (as on Platform)
const HERO_LAYERS = {
  photoBox: 'inset-0',
  photo: 'object-cover object-[72%_center] md:object-left xl:object-top',
  photoSizes: '100vw',
  shade: 'hidden',
  wash: 'hidden',
  fade: 'inset-0 max-md:bg-[linear-gradient(to_top,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.85)_40%,rgba(255,255,255,0.2)_75%,rgba(255,255,255,0)_100%)]',
}

/**
 * About — Figma frame 2909:1598 "About us" (1440×3789, section "30 Nov - New look"): the light photo hero,
 * "Why we started Preconfigured" (StoryText), "Built by people who grew up in manufacturing" (TextImageSplit on the
 * New dark gradient), "Built by experts…" (FeatureCards with three illustrations), "Backed by the best" (BackersGrid),
 * then the CTA banner on the New dark gradient. Header and Footer come from the root layout; copy lives in content/about.js.
 */
export default function AboutPage() {
  return (
    <>
      <PlatformHero title={HERO.title} accent={HERO.accent} image={HERO.image} mobileImage={HERO.mobileImage} alt={HERO.alt} layers={HERO_LAYERS} titleWidth="max-w-[1064px]" />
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
