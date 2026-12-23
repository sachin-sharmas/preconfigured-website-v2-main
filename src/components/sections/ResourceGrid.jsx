'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Section, Container } from '@/components/ui/Section.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import Button from '@/components/ui/Button.jsx'
import { Calendar, Book } from '@/components/ui/Icons.jsx'

const ICONS = { event: Calendar, blog: Book }

export default function ResourceGrid({ title, filters = [], items = [] }) {
  const [filter, setFilter] = useState(filters[0]?.id ?? 'all')
  const visible = filter === 'all' ? items : items.filter((item) => item.type === filter)

  return (
    <Section>
      <Container className="flex flex-col items-start">
        <div className="flex w-full flex-col gap-[20px] lg:flex-row lg:items-start lg:justify-between lg:gap-[40px]">
          <Reveal as="h2" className="max-w-[900px] font-sans text-[28px] leading-[34px] font-medium text-[#141413] md:text-[40px] md:leading-[50px]">
            {title}
          </Reveal>
          {filters.length > 1 && (
            <Reveal delay={0.1} role="tablist" aria-label="Filter resources" className="flex shrink-0 items-center gap-[4px] self-start rounded-full bg-mist p-[8px] md:p-[16px]">
              {filters.map((f) => {
                const on = f.id === filter
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setFilter(f.id)}
                    className={`flex h-[40px] cursor-pointer items-center justify-center rounded-full px-[16px] font-sans text-[16px] leading-[21px] transition-colors duration-200 md:px-[20px] md:text-[18px] ${
                      on ? 'bg-plum font-medium text-white' : 'font-normal text-[#3d3d3d] hover:bg-magenta/10 hover:text-purple'
                    }`}
                  >
                    {f.label}
                  </button>
                )
              })}
            </Reveal>
          )}
        </div>

        <ul key={filter} className="mt-[32px] grid w-full grid-cols-1 gap-[20px] md:mt-[40px] md:grid-cols-2 md:gap-[28px]">
          {visible.map((item, i) => {
            const Icon = ICONS[item.type] ?? Book
            return (
              <Reveal as="li" key={item.id} delay={0.1 + i * 0.15} className="group/card flex flex-col overflow-hidden rounded-[6px] border border-[#d8d7d5] bg-white">
                <Link href={item.href} className="relative block aspect-[640/360] w-full overflow-hidden bg-[#f9f7fa]" aria-label={item.title}>
                  {item.imageFit === 'logo' ? (
                    <span className="absolute inset-0 flex items-center justify-center p-[32px] md:p-[48px]">
                      <Image src={item.image} alt={item.alt} className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover/card:scale-105" />
                    </span>
                  ) : (
                    <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 640px, 100vw" className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-105" />
                  )}
                </Link>
                <div className="flex flex-1 flex-col gap-[16px] p-[20px] md:gap-[22px] md:p-[24px] lg:p-[30px]">
                  <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[6px]">
                    <span className="flex items-center gap-[8px] font-sans text-[16px] leading-[22px] font-normal text-[#141413] md:text-[18px]">
                      <Icon className="shrink-0 text-[#141413]" />
                      {item.typeLabel}
                    </span>
                    <span className="font-sans text-[16px] leading-[22px] font-normal text-[#61605e] md:text-[18px]">{item.meta}</span>
                  </div>
                  <h3 className="font-sans text-[20px] leading-[26px] font-medium text-[#141413] md:text-[22px] md:leading-[28px] lg:text-[24px] lg:leading-[30px]">{item.title}</h3>
                  <p className="font-sans text-[16px] leading-[22px] font-normal text-[#61605e] md:text-[18px] md:leading-[24px] lg:text-[20px]">{item.excerpt}</p>
                  <div className="mt-auto pt-[16px] md:pt-[34px]">
                    <Button href={item.href} variant="headerSolid">
                      {item.cta}
                    </Button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
