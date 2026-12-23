'use client'

import { useEffect, useState } from 'react'
import { Section, Container } from '@/components/ui/Section.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import useInView from '@/hooks/useInView.js'

const MEDIA_TONE = { grey: 'bg-[#f9f7fa]', white: 'bg-white' }
const GAP = { md: 'mt-[28px] md:mt-[36px]', lg: 'mt-[32px] md:mt-[60px]' }

// from sm up the artwork is drawn a little larger than its 426×244 card (cropping the empty margins) so it reads at
// card size; an item's `artScale` overrides it (1 for artwork that already runs to the card's edges)
export const ART_SCALE = 1.15

export default function FeatureCards({ title, intro, items = [], tone = 'white', mediaPosition = 'top', mediaTone = 'grey', gap = 'md', dots = null, introClassName = 'max-w-[979px]', introGap = 'md', tightText = false, textSpacing, bodyLeading = '' }) {
  const [ref, inView] = useInView(0.2)
  // latch: the illustrations mount the first time the row is reached and stay mounted
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (inView) setSeen(true)
  }, [inView])

  const mediaFirst = mediaPosition !== 'bottom'

  return (
    <Section tone={tone}>
      {dots && <CornerDots {...dots} />}
      <Container className="flex flex-col items-start">
        <SectionHeading title={title} intro={intro} introGap={introGap} introClassName={introClassName} />

        <ul ref={ref} className={`grid w-full grid-cols-1 gap-[28px] lg:grid-cols-3 lg:gap-[16px] ${GAP[gap] ?? GAP.md}`}>
          {items.map((item, i) => {
            const media = <div className={`flex aspect-[426/244] w-full items-center justify-center overflow-hidden rounded-[6px] ${MEDIA_TONE[mediaTone] ?? MEDIA_TONE.grey} ${mediaFirst ? '' : 'mt-[20px]'}`}>{seen && <div className="size-full sm:scale-(--art-scale)" style={{ '--art-scale': item.artScale ?? ART_SCALE }}>{item.media}</div>}</div>
            const text = (
              // media below: the text block grows so every row's illustration cards line up at the same height
              // textSpacing / bodyLeading: opt-in overrides (AI Transformation) for the title → body spacing and body line height
              <div className={`flex flex-col border-t border-[#dbdbd8] ${textSpacing ?? (tightText ? 'gap-[4px] pt-[16px]' : 'gap-[12px] pt-[20px] md:gap-[20px]')} ${mediaFirst ? 'mt-[20px]' : 'flex-1'}`}>
                <h3 className={`${tightText ? 'font-display' : 'font-sans'} text-[20px] leading-[26px] font-medium text-[#141413] md:text-[24px] md:leading-[30px]`}>{item.title}</h3>
                <p className={`${tightText ? 'font-display md:leading-[24px]' : 'font-sans'} text-[16px] leading-[22px] font-normal text-[#61605e] md:text-[20px] ${bodyLeading}`}>{item.description}</p>
              </div>
            )
            return (
              <Reveal as="li" key={item.id ?? item.title} delay={0.1 + i * 0.15} className={`flex flex-col ${mediaFirst ? '' : 'pb-[20px]'}`}>
                {mediaFirst ? media : text}
                {mediaFirst ? text : media}
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
