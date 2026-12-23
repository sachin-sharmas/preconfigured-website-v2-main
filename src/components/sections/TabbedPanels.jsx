'use client'

import { useEffect, useState } from 'react'
import { Section, Container } from '@/components/ui/Section.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import { ChevronRight } from '@/components/ui/Icons.jsx'
import useInView from '@/hooks/useInView.js'

const pad = (n) => String(n).padStart(2, '0')

export default function TabbedPanels({ title, intro, tabs = [], interval = 3000 }) {
  const [index, setIndex] = useState(0)
  const [sectionRef, inView] = useInView(0.3)
  const active = tabs[index] ?? tabs[0]

  useEffect(() => {
    if (!inView || tabs.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % tabs.length), interval)
    return () => clearTimeout(timer)
  }, [inView, index, interval, tabs.length])

  if (!active) return null

  return (
    <Section ref={sectionRef}>
      <Container className="flex flex-col items-start">
        <SectionHeading title={title} intro={intro} introGap="xs" titleClassName="max-w-[900px]" introClassName="max-w-[694px]" />

        <div className="mt-[32px] flex w-full flex-col gap-[28px] md:mt-[60px] lg:grid lg:grid-cols-[minmax(0,506fr)_minmax(0,740fr)] lg:items-stretch lg:gap-[63px]">
          <Reveal delay={0.1} role="tablist" aria-orientation="vertical" aria-label={typeof title === 'string' ? title : undefined} className="flex flex-col">
            {tabs.map((tab, i) => {
              const on = i === index
              return (
                <button
                  key={tab.id ?? tab.title}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id ?? i}`}
                  aria-selected={on}
                  aria-controls={`panel-${tab.id ?? i}`}
                  onClick={() => setIndex(i)}
                  className={`flex min-h-[64px] w-full cursor-pointer items-center gap-[20px] px-[12px] py-[16px] text-left transition-colors duration-300 md:min-h-[77px] md:gap-[28px] md:py-[20px] ${
                    on ? 'bg-[#f9f7fa]' : 'hover:bg-[#fcfbfc]'
                  }`}
                >
                  <span className="w-[22px] shrink-0 font-display text-[16px] leading-[30px] font-normal tracking-[-0.03em] text-[#61605e] md:text-[18px]">{pad(i + 1)}</span>
                  <span className="flex-1 font-display text-[20px] leading-[28px] font-medium tracking-[-0.03em] text-[#222222] md:text-[24px] md:leading-[30px]">{tab.title}</span>
                  <ChevronRight className={`shrink-0 transition-colors duration-300 ${on ? 'text-[#141413]' : 'text-[#9a9a98]'}`} />
                </button>
              )
            })}
          </Reveal>

          {/* the panel stretches to the height of the tab list so their bottom edges line up (Figma: both 309px) */}
          <Reveal delay={0.2} className="flex w-full flex-col lg:self-stretch">
            <div role="tabpanel" id={`panel-${active.id ?? index}`} aria-labelledby={`tab-${active.id ?? index}`} className="grid rounded-[6px] bg-[#f9f7fa] p-[24px] md:p-[36px] lg:flex-1">
              {/* below lg the panel sits under the tabs: invisible copies of the other panels hold it at the tallest
                  one's height so the autoplay doesn't make the page below jump */}
              {tabs.map((tab, i) =>
                i === index ? null : (
                  <div key={`ghost-${tab.id ?? i}`} aria-hidden="true" className="invisible flex flex-col [grid-area:1/1] lg:hidden">
                    <PanelBody tab={tab} />
                  </div>
                ),
              )}
              <div key={active.id ?? index} className="panel-in flex flex-col [grid-area:1/1]">
                <PanelBody tab={active} />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}

function PanelBody({ tab }) {
  return (
    <>
      <p className="max-w-[668px] font-display text-[16px] leading-[22px] font-normal text-[#61605e] md:text-[20px] md:leading-[24px]">{tab.body}</p>
      {tab.stats?.length > 0 && (
        <ul className="mt-[24px] grid grid-cols-1 gap-x-[20px] gap-y-[20px] sm:grid-cols-2 md:mt-[32px] md:gap-y-[32px]">
          {tab.stats.map((stat, k) => (
            <li key={stat.label} className="flex flex-col gap-[4px]">
              <span className="font-display text-[16px] leading-[24px] font-medium text-[#61605e]">{stat.label}</span>
              <span className="relative block h-[16px] w-full max-w-[208px] rounded-full bg-[#690375]/25">
                <span className="bar-grow absolute inset-y-0 left-0 rounded-full bg-[#690375]" style={{ width: `${stat.value}%`, animationDelay: `${k * 0.06}s` }} />
                <span className="knob-slide absolute top-1/2 flex size-[14px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#dbdbd8] bg-white" style={{ left: `${stat.value}%`, animationDelay: `${k * 0.06}s` }}>
                  <span className="block size-[6px] rounded-full bg-[#e84c20]" />
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
