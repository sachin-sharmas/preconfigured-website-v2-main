import GlowHero from '@/components/sections/GlowHero.jsx'
import MediaFeatureList from '@/components/sections/MediaFeatureList.jsx'
import FeatureCards from '@/components/sections/FeatureCards.jsx'
import TabbedPanels from '@/components/sections/TabbedPanels.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import SystemsStack from '@/components/illustrations/SystemsStack.jsx'
import TechDebtStack from '@/components/illustrations/TechDebtStack.jsx'
import DuplicateRecords from '@/components/illustrations/DuplicateRecords.jsx'
import RekeyFlow from '@/components/illustrations/RekeyFlow.jsx'
import { HERO, SYSTEMS, LEGACY, MODERNIZATION } from '@/content/ai-readiness.js'

export const metadata = {
  title: 'AI Readiness',
  description: HERO.description,
}

// DuplicateRecords' artwork sits high in its card, so it is nudged to the card's vertical middle (RekeyFlow centres itself)
const LEGACY_MEDIA = { debt: <TechDebtStack />, data: <DuplicateRecords className="translate-y-[5%]" />, disconnected: <RekeyFlow /> }
// TechDebtStack's stack already reaches the top of the card, so it is not enlarged
const LEGACY_SCALE = { debt: 1 }

export default function AiReadinessPage() {
  return (
    <>
      <GlowHero flat title={HERO.title} accent={HERO.accent} mobileTitle={HERO.mobileTitle} mobileAccent={HERO.mobileAccent} description={HERO.description} image={HERO.image} edge={HERO.edge} mobileImage={HERO.mobileImage} alt={HERO.alt} />
      <main>
        <MediaFeatureList
          variant="plain"
          title={SYSTEMS.title}
          media={<SystemsStack />}
          items={SYSTEMS.items}
        />
        <FeatureCards
          tone="grey"
          mediaPosition="bottom"
          mediaTone="white"
          gap="lg"
          introGap="xs"
          tightText
          textSpacing="gap-[10px] pt-[16px] md:gap-[14px]"
          title={LEGACY.title}
          intro={LEGACY.intro}
          introClassName="max-w-[694px]"
          items={LEGACY.items.map((item) => ({ ...item, media: LEGACY_MEDIA[item.id], artScale: LEGACY_SCALE[item.id] }))}
        />
        <TabbedPanels title={MODERNIZATION.title} intro={MODERNIZATION.intro} tabs={MODERNIZATION.tabs} />
        <CtaBanner />
      </main>
    </>
  )
}
