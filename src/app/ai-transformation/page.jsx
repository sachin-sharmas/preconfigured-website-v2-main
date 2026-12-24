import PlatformHero, { COMPOSITE_LAYERS } from '@/components/sections/PlatformHero.jsx'
import FeatureCards from '@/components/sections/FeatureCards.jsx'
import StepsTimeline from '@/components/sections/StepsTimeline.jsx'
import TeamCards from '@/components/sections/TeamCards.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import SilosChart from '@/components/illustrations/SilosChart.jsx'
import RethinkWorkMap from '@/components/illustrations/RethinkWorkMap.jsx'
import EvaluateCycle from '@/components/illustrations/EvaluateCycle.jsx'
import { ROW_DELAYS } from '@/components/illustrations/loopInRow.js'
import { HERO, PLAYBOOK, STEPS, TEAM } from '@/content/ai-transformation.js'

export const metadata = {
  title: 'AI Transformation',
  description: 'AI is not another system to roll out.',
}

// one loop length and staggered starts, so the three never restart (near empty) at the same time
const PERIOD = 7.3
const MEDIA = {
  team: <SilosChart period={PERIOD} />,
  work: <RethinkWorkMap period={PERIOD} delay={ROW_DELAYS[1]} />,
  ongoing: <EvaluateCycle period={PERIOD} delay={ROW_DELAYS[2]} />,
}
// RethinkWorkMap's two panels and SilosChart's background reach the card edges, so neither is scaled (SilosChart
// shrinks its own chart inside)
const ART_SCALE = { team: 1, work: 1 }

// "New dark gradient" (#2C0E37 28% → #14061A 85% → #000 91% along Figma's diagonal)
const CTA_BG = 'bg-[linear-gradient(150deg,#2c0e37_35.5%,#14061a_97.6%,#000_104%)]'

export default function AiTransformationPage() {
  return (
    <>
      <PlatformHero
        title={HERO.title}
        accent={HERO.accent}
        image={HERO.image}
        mobileImage={HERO.mobileImage}
        mobileTitle={HERO.mobileTitle}
        mobileAccent={HERO.mobileAccent}
        mobileGutter="max-md:pl-[20px]"
        mobileAccentClassName="max-md:max-w-[290px]"
        alt={HERO.alt}
        layers={COMPOSITE_LAYERS}
        edge={HERO.edge}
        heightClassName="h-[600px] md:h-[780px]"
        titleWidth="max-w-[664px] lg:max-w-[726px]"
      />
      <main>
        <FeatureCards
          title={PLAYBOOK.title}
          intro={PLAYBOOK.intro}
          textSpacing="gap-[10px] pt-[16px] md:gap-[14px]"
          bodyLeading="md:leading-[24px]"
          items={PLAYBOOK.items.map((item) => ({ ...item, media: MEDIA[item.id], artScale: ART_SCALE[item.id] }))}
        />
        <StepsTimeline title={STEPS.title} steps={STEPS.steps} variant="plum" />
        <TeamCards title={TEAM.title} intro={TEAM.intro} pills={TEAM.pills} cards={TEAM.cards} />
        <CtaBanner background={CTA_BG} />
      </main>
    </>
  )
}
