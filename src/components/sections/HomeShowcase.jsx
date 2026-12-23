'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import RolloutJourney from '@/components/illustrations/RolloutJourney.jsx'
import SystemsCircles from '@/components/illustrations/SystemsCircles.jsx'
import KpiCards from '@/components/illustrations/KpiCards.jsx'
import KpiStack from '@/components/illustrations/KpiStack.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import SplitLines from '@/components/ui/SplitLines.jsx'
import { Section, Container } from '@/components/ui/Section.jsx'
import { ArrowRight, ArrowUpRight } from '@/components/ui/Icons.jsx'
import useInView from '@/hooks/useInView.js'

/**
 * HomeShowcase — "Our forward deployed platform brings together Industrial and AI experts." with three
 * illustrated features. layout "row" (default, home): three equal columns on mist. layout "stacked"
 * (/home-option2, Figma 3543:1447 "G two stacked beside one tall card"): on the #f6f6f6 band, "Teams" and
 * "Deep understanding" stacked in a wider left column (250px artwork, kept short on request) beside a tall
 * "Outcomes" card whose KPI cards stack vertically (KpiStack). Each white card holds its own title and description,
 * which rise in line by line (FeatureCard), and all gaps are 16px so the card edges line up; below lg it falls back to one column with the
 * row layout's cards.
 */
export default function HomeShowcase({ layout = 'row' }) {
  const params = useSearchParams()
  const isDev = process.env.NODE_ENV === 'development'
  const seekParam = isDev ? params.get('seek') : null
  const debugSeek = seekParam == null ? undefined : Number(seekParam)
  const [ref, inView] = useInView(0.2)
  // latch: the illustrations mount the first time the section is reached and stay mounted
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (inView) setSeen(true)
  }, [inView])

  const features = [
    {
      id: 'teams',
      title: 'Teams that sit in your office and build with you.',
      description: 'Embedded from discovery to scale.',
      Media: RolloutJourney,
      artScale: 1, // same scale as SystemsCircles beside it, so the two cards' circles match
    },
    {
      id: 'understanding',
      title: 'Deep understanding of your problems.',
      description: 'Across systems, teams and workflows.',
      Media: SystemsCircles,
    },
    {
      id: 'outcomes',
      title: 'Outcomes, not token counts.',
      description: 'Lower costs, higher revenue, better throughput.',
      Media: KpiCards,
    },
  ]

  return (
    <Section tone={layout === 'stacked' ? 'smoke' : 'grey'}>
      <Container className={`flex flex-col items-start ${layout === 'stacked' ? 'gap-[24px] md:gap-[32px]' : 'gap-[36px] md:gap-[60px]'}`}>
        <Reveal as="h2" className="max-w-[1120px] font-display text-[28px] leading-[34px] font-normal text-[#141413] md:text-[40px] md:leading-[50px]">
          Our forward deployed platform brings together Industrial and AI experts.
        </Reveal>

        {layout === 'stacked' ? (
          <ul ref={ref} className="grid w-full grid-cols-1 gap-[16px] lg:grid-cols-[1.3fr_1fr]">
            {/* left column: the first two features, stacked */}
            {features.slice(0, 2).map((f, i) => (
              <FeatureCard key={f.id} f={f} delay={0.1 + i * 0.15} className="lg:col-start-1">
                <div className="flex h-[220px] w-full items-center justify-center overflow-hidden sm:h-[270px] lg:h-[250px]">
                  {seen && <f.Media seek={debugSeek} />}
                </div>
              </FeatureCard>
            ))}
            {/* right column: the outcomes feature, its card running the full height of the left column */}
            <FeatureCard f={features[2]} delay={0.4} className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <div className="flex h-[190px] w-full items-center justify-center overflow-hidden sm:h-[270px] lg:hidden">
                {seen && <KpiCards outlined={false} seek={debugSeek} />}
              </div>
              {/* the stack is laid out absolutely so the card takes the left column's height instead of setting it;
                  28px side margins line it up with the title */}
              <div className="relative mx-[28px] mt-[8px] mb-[28px] hidden min-h-0 flex-1 lg:block">
                {seen && <KpiStack seek={debugSeek} className="absolute inset-0" />}
              </div>
            </FeatureCard>
          </ul>
        ) : (
          <ul ref={ref} className="grid w-full grid-cols-1 gap-[28px] lg:grid-cols-3 lg:gap-[16px]">
            {features.map((f, i) => (
              <Feature key={f.id} f={f} delay={0.1 + i * 0.15} className="lg:row-span-2 lg:grid lg:grid-rows-subgrid">
                {/* on desktop the li is a subgrid, so the text rows are as tall as the tallest column and the three cards line up (the 16px row gap replaces the margin) */}
                <div className="mt-[16px] flex h-[270px] lg:mt-0 w-full items-center justify-center overflow-hidden rounded-[6px] bg-white">
                  {seen && (
                    <div className="size-full sm:scale-(--art-scale)" style={{ '--art-scale': f.artScale ?? 1 }}>
                      <f.Media seek={debugSeek} />
                    </div>
                  )}
                </div>
              </Feature>
            ))}
          </ul>
        )}
      </Container>
    </Section>
  )
}

// stacked layout: one white card with the title and description (rising in line by line) above its illustration (children)
function FeatureCard({ f, delay, className = '', children }) {
  return (
    <Reveal as="li" delay={delay} className={`group flex flex-col overflow-hidden rounded-[6px] bg-white ${className}`}>
      <div className="flex items-start justify-between gap-[14px] px-[20px] pt-[20px] pb-[12px] motion-reduce:**:transition-none! md:px-[28px] md:pt-[28px]">
        <div className="min-w-0 flex-1">
          <SplitLines as="h3" text={f.title} delay={delay + 0.25} className="font-display text-[20px] leading-[26px] font-medium text-[#141413] md:text-[24px] md:leading-[30px]" />
          <SplitLines as="p" text={f.description} delay={delay + 0.4} className="mt-[8px] font-display text-[16px] leading-[22px] font-normal text-[#61605e] md:mt-[12px] md:text-[20px] md:leading-[24px]" />
        </div>
        <HoverArrow />
      </div>
      {children}
    </Reveal>
  )
}

function HoverArrow() {
  return (
    <span className="relative mt-[5px] block size-[16px] shrink-0 text-[#61605e]">
      <ArrowRight size={16} className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0" />
      <ArrowUpRight size={16} className="absolute inset-0 text-magenta opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </span>
  )
}

// row layout: one feature, the grey rule, title + description with the hover arrow, then its illustration card (children)
function Feature({ f, delay, className = '', children }) {
  return (
    <Reveal as="li" delay={delay} className={`group flex flex-col border-t border-[#dbdbd8] pt-[25px] ${className}`}>
      <div className="flex items-start justify-between gap-[14px]">
        <div className="flex max-w-[396px] flex-col">
          <h3 className="font-display text-[20px] leading-[26px] font-medium text-[#141413] md:text-[24px] md:leading-[30px]">{f.title}</h3>
          <p className="pt-[12px] font-display text-[16px] leading-[22px] font-normal text-[#61605e] md:pt-[16px] md:text-[20px] md:leading-[24px]">{f.description}</p>
        </div>
        <HoverArrow />
      </div>
      {children}
    </Reveal>
  )
}
