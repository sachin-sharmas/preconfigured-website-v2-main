'use client'

import { useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import { Section, Container } from '@/components/ui/Section.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'

export default function SplitPanels({ title, intro, panels = [] }) {
  const headRef = useRef(null)
  const introRef = useRef(null)
  const stackRef = useRef(null)

  // measure the heading block (title + intro) so the later cards know where to pin (its height changes with line wraps)
  useLayoutEffect(() => {
    const head = headRef.current
    const stack = stackRef.current
    if (!head || !stack) return
    const measure = () => stack.style.setProperty('--stack-head-h', `${head.offsetHeight + (introRef.current?.offsetHeight ?? 0)}px`)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(head)
    if (introRef.current) ro.observe(introRef.current)
    return () => ro.disconnect()
  }, [])

  const [first, ...rest] = panels

  return (
    <Section overflow="clip">
      <Container ref={stackRef} className="flex flex-col">
        {/* stage: heading + first card pin together */}
        <div className="stack-stage">
          {/* only the title pins on phones (a pinned intro would fill half the screen); the intro sits outside .stack-head */}
          <div ref={headRef} className="stack-head">
            <SectionHeading title={title} titleClassName="max-w-[900px]" />
          </div>
          {intro && (
            <div ref={introRef} className="pt-[4px] md:pt-[8px] lg:pt-[24px]">
              <Reveal as="p" className="max-w-[760px] font-display text-[16px] leading-[22px] font-normal text-[#61605e] md:text-[20px] md:leading-[24px]">
                {intro}
              </Reveal>
            </div>
          )}
          {first && (
            <div className="stack-gap mt-[32px] md:mt-[80px]">
              <PanelCard panel={first} />
            </div>
          )}
        </div>

        {rest.map((panel, k) => (
          <div key={panel.id ?? panel.title} className="stack-card mt-[28px] lg:mt-[80px]" style={{ '--stack-i': k + 1 }}>
            <PanelCard panel={panel} />
          </div>
        ))}
      </Container>
    </Section>
  )
}

function PanelCard({ panel }) {
  const right = panel.imageSide === 'right'
  const columns = right ? 'lg:grid-cols-[minmax(0,538fr)_minmax(0,711fr)]' : 'lg:grid-cols-[minmax(0,711fr)_minmax(0,538fr)]'
  return (
    <article
      className={`flex flex-col gap-[28px] bg-white py-[20px] md:py-[32px] lg:grid lg:items-start lg:gap-[63px] ${columns}`}
    >
      <Reveal className={`relative aspect-[711/385] w-full overflow-hidden rounded-[6px] bg-[#f9f7fa] ${right ? 'lg:order-2' : ''}`}>
        <Image src={panel.image} alt={panel.alt} fill sizes="(min-width: 1024px) 711px, 100vw" className="object-cover" />
        {panel.shade && <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.4)_0%,rgba(0,0,0,0)_60%)]" />}
      </Reveal>

      <Reveal delay={0.2} className={`flex flex-col ${right ? 'lg:order-1' : ''}`}>
        <h3 className="font-sans text-[24px] leading-[32px] font-medium text-[#141413] md:text-[30px] md:leading-[42px]">{panel.title}</h3>
        <ul className="mt-[12px] flex flex-col md:mt-[20px]">
          {panel.items.map((item, k) => (
            <li
              key={item}
              className={`flex gap-[12px] border-b border-[#dbdbd8] pb-[16px] font-sans text-[16px] leading-[22px] font-normal text-[#61605e] md:pb-[20px] md:text-[20px] md:leading-[24px] ${
                k === 0 ? 'pt-[16px] md:pt-[20px]' : 'mt-[16px] md:mt-[20px]'
              }`}
            >
              <span aria-hidden="true" className="w-[18px] shrink-0 text-center">
                •
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </article>
  )
}
