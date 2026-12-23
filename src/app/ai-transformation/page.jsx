import PlatformHero from '@/components/sections/PlatformHero.jsx'
import FeatureCards from '@/components/sections/FeatureCards.jsx'
import StepsTimeline from '@/components/sections/StepsTimeline.jsx'
import TeamTabs from '@/components/sections/TeamTabs.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import SilosChart from '@/components/illustrations/SilosChart.jsx'
import RethinkWorkMap from '@/components/illustrations/RethinkWorkMap.jsx'
import EvaluateCycle from '@/components/illustrations/EvaluateCycle.jsx'
import { HERO, PLAYBOOK, STEPS, TEAM } from '@/content/ai-transformation.js'

export const metadata = {
  title: 'AI Transformation',
  description: 'AI is not another system to roll out.',
}

const MEDIA = { team: <SilosChart />, work: <RethinkWorkMap />, ongoing: <EvaluateCycle /> }
// RethinkWorkMap's two panels and SilosChart's background reach the card edges, so neither is scaled (SilosChart
// shrinks its own chart inside)
const ART_SCALE = { team: 1, work: 1 }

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
        layers={HERO_LAYERS}
        heightClassName="h-[600px] md:h-[740px]"
        titleWidth="max-w-[664px]"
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
        <TeamTabs title={TEAM.title} intro={TEAM.intro} pills={TEAM.pills} tabs={TEAM.tabs} />
        <CtaBanner background={CTA_BG} />
      </main>
    </>
  )
}
