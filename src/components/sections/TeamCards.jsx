'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Section, Container } from '@/components/ui/Section.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import Reveal from '@/components/ui/Reveal.jsx'

// the colour wash of the Figma photos (node 3543:1689, orange → magenta → purple at 27%), from the top corner on the given side
const TINT = {
  left: 'bg-[linear-gradient(116deg,rgba(255,125,41,0.27)_-10%,rgba(240,64,107,0.27)_12%,rgba(158,31,122,0.257)_29%,rgba(82,31,117,0.065)_50.6%,rgba(51,26,84,0)_70%)]',
  right: 'bg-[linear-gradient(244deg,rgba(255,125,41,0.27)_-10%,rgba(240,64,107,0.27)_12%,rgba(158,31,122,0.257)_29%,rgba(82,31,117,0.065)_50.6%,rgba(51,26,84,0)_70%)]',
}

/**
 * TeamCards — heading, intro and tags, then two cards side by side (AI Transformation "A dedicated deployment team").
 * From lg one card is open (60% wide: photo, white title and bullets) and the other closed (40%: its photo faded and grey, as if disabled, with only the title). Hovering,
 * focusing or tapping a card opens it and closes the other; when the mouse leaves the cards the first one opens again.
 * Below lg there is no hover, so the cards are stacked and both open.
 * cards: [{ id, title, items, image, alt, tint: "left" | "right", position: object-position class }]
 */
export default function TeamCards({ title, intro, pills = [], cards = [] }) {
  const [active, setActive] = useState(0)

  return (
    <Section>
      <Container className="flex flex-col items-start">
        <SectionHeading title={title} intro={intro} introGap="md" titleClassName="max-w-[535px]" introClassName="max-w-[669px]" />

        {/* expertise tags (Figma 2909:1278): plum 1px outline, plum 500 20px text, 44px tall, 17px apart; static, not links */}
        {pills.length > 0 && (
          <Reveal as="ul" delay={0.1} className="mt-[20px] flex flex-wrap gap-[10px] md:mt-[31px] md:gap-[17px]">
            {pills.map((pill) => (
              <li
                key={pill}
                className="flex h-[36px] items-center rounded-full border border-plum px-[12px] font-sans text-[15px] leading-[20px] font-medium text-plum md:h-[44px] md:text-[20px] md:leading-[24px]"
              >
                {pill}
              </li>
            ))}
          </Reveal>
        )}

        <Reveal delay={0.1} className="mt-[32px] w-full md:mt-[62px]">
          <div
            className="flex w-full flex-col gap-[10px] lg:h-[542px] lg:flex-row"
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setActive(0)
            }}
          >
            {cards.map((card, i) => {
              const on = i === active
              return (
                <article
                  key={card.id}
                  tabIndex={0}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setActive(i)
                  }}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`relative flex h-[480px] min-w-0 flex-col justify-end overflow-hidden rounded-[8px] bg-mist p-[24px] outline-offset-2 transition-[flex-grow] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-purple motion-reduce:transition-none md:h-[520px] md:p-[32px] lg:h-full lg:basis-0 ${on ? 'lg:grow-[6]' : 'lg:grow-[4]'}`}
                >
                  <div className={`absolute inset-0 transition-[opacity,filter] duration-[450ms] motion-reduce:transition-none ${on ? '' : 'lg:opacity-30 lg:grayscale'}`}>
                    <Image src={card.image} alt={card.alt} fill sizes="(min-width: 1024px) 790px, 100vw" className={`object-cover ${card.position ?? ''}`} />
                    <div className={`absolute inset-0 ${TINT[card.tint] ?? ''}`} />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,6,26,0)_30%,rgba(20,6,26,0.88)_100%)]" />
                  </div>

                  <h3 className={`relative font-sans text-[24px] leading-[32px] font-medium transition-colors duration-300 md:text-[30px] md:leading-[42px] ${on ? 'text-white' : 'text-white lg:text-[#141413]'}`}>
                    {card.title}
                  </h3>
                  {/* the row height animates, so the title slides up as the bullets appear; their width is fixed so the text never re-wraps */}
                  <div
                    className={`relative grid transition-[grid-template-rows,opacity] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${on ? 'grid-rows-[1fr]' : 'grid-rows-[1fr] lg:grid-rows-[0fr] lg:opacity-0'}`}
                  >
                    <ul className="min-h-0 list-disc overflow-hidden pl-[22px] font-sans text-[16px] leading-[22px] font-normal text-white/90 md:text-[18px] md:leading-[24px] lg:w-[450px] xl:w-[620px]">
                      {card.items.map((item) => (
                        <li key={item} className="pt-[10px]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              )
            })}
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
