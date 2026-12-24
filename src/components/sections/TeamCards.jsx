'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Section, Container } from '@/components/ui/Section.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'

// plum (#2C0E37) gradient over each open photo, stop for stop from Figma: first card 3543:1685, second card 3674:657
const WASHES = [
  'bg-[linear-gradient(182deg,rgba(44,14,55,0)_-20.3%,rgba(44,14,55,0.25)_17.4%,rgba(44,14,55,0.36)_35.3%,rgba(44,14,55,0.46)_49.2%,rgba(44,14,55,1)_106.8%)]',
  'bg-[linear-gradient(182deg,rgba(44,14,55,0)_-17.2%,rgba(44,14,55,0.25)_8.2%,rgba(44,14,55,0.36)_31.6%,rgba(44,14,55,0.46)_43.3%,rgba(44,14,55,1)_119.3%)]',
]

/**
 * TeamCards — heading, intro and tags, then two cards side by side, 10px apart (AI Transformation
 * "A dedicated deployment team", Figma 3543:1663).
 * From lg one card is open (737 of 1311: photo with the plum gradient, title and bullets) and the other closed (574: photo at 15% under a
 * 74% plum cover, title only). Hovering, focusing or tapping a card opens it and closes the other; when the mouse leaves, the first one opens again.
 * Below lg there is no hover, so the cards are stacked and both open.
 * cards: [{ id, title, items, image, alt, position: object-position class }]
 */
export default function TeamCards({ title, intro, pills = [], cards = [] }) {
  const [active, setActive] = useState(0)

  return (
    <Section className="lg:pb-[75px]">
      <CornerDots position="top-left" width={506} height={50} fade={false} className="max-md:hidden" />
      <CornerDots position="top-right" width={632} height={367} fade={false} />
      <CornerDots position="bottom-left" width={640} height={250} phoneHeight={50} fade={false} />
      <Container className="flex flex-col items-start">
        <SectionHeading title={title} intro={intro} introGap="md" titleClassName="max-w-[535px]" introClassName="max-w-[669px]" />

        {/* expertise tags (Figma 2909:1278): grey (#61605E 20%) 1px outline, plum 500 18px text, 44px tall, 12px apart; static, not links */}
        {pills.length > 0 && (
          <Reveal as="ul" delay={0.1} className="mt-[20px] flex flex-wrap gap-[10px] md:mt-[31px] md:gap-[12px]">
            {pills.map((pill) => (
              <li
                key={pill}
                className="flex h-[36px] items-center rounded-full border border-[#61605e]/20 px-[14px] font-sans text-[15px] leading-[20px] font-medium tracking-[-0.01em] text-plum md:h-[44px] md:px-[20px] md:text-[18px] md:leading-[24px]"
              >
                {pill}
              </li>
            ))}
          </Reveal>
        )}

        <Reveal delay={0.1} className="mt-[32px] w-full md:mt-[48px]">
          <div
            className="flex w-full flex-col gap-[10px] lg:h-[383px] lg:flex-row"
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setActive(0)
            }}
          >
            {cards.map((card, i) => {
              const on = i === active // the grow values below are the Figma widths (737 / 574) minus 80px of side padding
              return (
                <article
                  key={card.id}
                  tabIndex={0}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setActive(i)
                  }}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`relative flex h-[480px] min-w-0 flex-col justify-end overflow-hidden rounded-[6px] bg-mist p-[24px] outline-offset-2 transition-[flex-grow] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-white max-lg:focus-visible:outline-purple motion-reduce:transition-none md:h-[520px] md:p-[32px] lg:h-full lg:basis-0 lg:px-[40px] lg:outline-offset-[-4px] ${on ? 'lg:grow-[657]' : 'lg:grow-[494]'}`}
                >
                  <div className={`absolute inset-0 transition-opacity duration-[450ms] motion-reduce:transition-none ${on ? '' : 'lg:opacity-15'}`}>
                    <Image src={card.image} alt={card.alt} fill sizes="(min-width: 1024px) 740px, 100vw" className={`object-cover ${card.position ?? ''}`} />
                  </div>
                  <div className={`absolute inset-0 transition-opacity duration-[450ms] motion-reduce:transition-none ${WASHES[i % WASHES.length]} ${on ? '' : 'lg:opacity-0'}`} />
                  <div className={`absolute inset-0 bg-plum/74 opacity-0 transition-opacity duration-[450ms] motion-reduce:transition-none ${on ? '' : 'lg:opacity-100'}`} />

                  <h3 className="relative font-sans text-[24px] leading-[32px] font-medium text-white md:text-[30px] md:leading-[42px]">
                    {card.title}
                  </h3>
                  {/* the row height animates, so the title slides up as the bullets appear; their width is fixed so the text never re-wraps */}
                  <div
                    className={`relative grid transition-[grid-template-rows,opacity] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${on ? 'grid-rows-[1fr]' : 'grid-rows-[1fr] lg:grid-rows-[0fr] lg:opacity-0'}`}
                  >
                    <ul className="min-h-0 list-disc overflow-hidden pl-[20px] font-sans text-[16px] leading-[22px] font-normal text-white md:text-[20px] md:leading-[24px] lg:w-[min(650px,calc((100vw-128px)*0.562-88px))]">
                      {card.items.map((item) => (
                        <li key={item} className="pt-[10px] last:pb-[4px] md:pt-[14px]">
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
