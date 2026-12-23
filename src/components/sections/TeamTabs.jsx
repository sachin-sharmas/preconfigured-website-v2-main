'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { Section, Container } from '@/components/ui/Section.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'

// Heading + intro, then a photo beside a pill tab list (solid #2C0E37 active tab) and the active tab's
// title and bullet list (AI Transformation "A dedicated deployment team", Figma 2909:1473).
// Phones: tabs → photo → copy. Every panel sits in the same grid cell so switching tabs never moves the page.
export default function TeamTabs({ title, intro, pills = [], tabs = [] }) {
  const [index, setIndex] = useState(0)
  const tabRefs = useRef([])

  const onKeyDown = (e) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (index + step + tabs.length) % tabs.length
    setIndex(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <Section className="lg:pb-[172px]">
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

        <div className={`mt-[32px] flex w-full flex-col gap-[24px] ${pills.length > 0 ? 'md:mt-[86px]' : 'md:mt-[62px]'} lg:grid lg:grid-cols-[minmax(0,535fr)_minmax(0,669fr)] lg:grid-rows-[auto_1fr] lg:gap-x-[107px] lg:gap-y-0`}>
          <Reveal delay={0.1} className="w-full lg:col-start-2 lg:row-start-1">
            <div
              role="tablist"
              aria-label={typeof title === 'string' ? title : undefined}
              onKeyDown={onKeyDown}
              className="grid w-full grid-cols-2 gap-[4px] rounded-[28px] bg-[#f9f7fa] p-[6px] sm:inline-flex sm:w-auto sm:rounded-full sm:p-[16px]"
            >
              {tabs.map((tab, i) => {
                const on = i === index
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[i] = el
                    }}
                    type="button"
                    role="tab"
                    id={`team-tab-${tab.id}`}
                    aria-selected={on}
                    aria-controls={`team-panel-${tab.id}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setIndex(i)}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-[12px] py-[4px] text-center font-sans text-[14px] leading-[18px] transition-colors duration-300 sm:min-h-[40px] sm:px-[20px] sm:text-[18px] sm:leading-[21px] ${
                      on ? 'bg-[#2c0e37] font-medium text-white' : 'font-normal text-[#3d3d3d] hover:bg-[#efe9f1] hover:text-[#2c0e37]'
                    }`}
                  >
                    {tab.title}
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* photos cross-fade */}
          <Reveal className="relative aspect-[535/444] w-full overflow-hidden rounded-[6px] bg-[#f6f6f6] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start">
            {tabs.map((tab, i) => (
              <Image
                key={tab.id}
                src={tab.image}
                alt={i === index ? tab.alt : ''}
                aria-hidden={i === index ? undefined : 'true'}
                fill
                sizes="(min-width: 1024px) 535px, 100vw"
                className={`object-cover transition-opacity duration-500 ${i === index ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </Reveal>

          <Reveal delay={0.2} className="grid w-full lg:col-start-2 lg:row-start-2 lg:pt-[80px]">
            {tabs.map((tab, i) => {
              const on = i === index
              return (
                <div
                  key={tab.id}
                  role="tabpanel"
                  id={`team-panel-${tab.id}`}
                  aria-labelledby={`team-tab-${tab.id}`}
                  aria-hidden={on ? undefined : 'true'}
                  className={`flex flex-col [grid-area:1/1] ${on ? 'panel-in' : 'invisible'}`}
                >
                  <h3 className="font-sans text-[24px] leading-[32px] font-medium text-[#141413] md:text-[30px] md:leading-[42px]">{tab.title}</h3>
                  <ul className="mt-[14px] flex max-w-[600px] list-disc flex-col gap-[14px] pl-[30px] font-sans text-[16px] leading-[22px] font-normal text-[#61605e] marker:text-[#61605e] md:mt-[22px] md:gap-[22px] md:text-[20px] md:leading-[24px]">
                    {tab.items.map((item) => (
                      <li key={item} className="pl-[2px]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
