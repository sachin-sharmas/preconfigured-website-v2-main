'use client'

import { useEffect, useRef, useState } from 'react'
import { Section, Container } from '@/components/ui/Section.jsx'
import SectionHeading from '@/components/ui/SectionHeading.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'

const pad = (n) => String(n).padStart(2, '0')

// variant "plum" (AI Transformation, Figma 2909:1441): solid #2C0E37 active step, #F6F6F6 idle steps with a
// #DBDBD8 ring, a 3px dotted #797979 connector, medium 28/36 titles and 20/24 copy. Default = the About look.

export default function StepsTimeline({ title, steps = [], tone = 'grey', variant = 'default', dots = null }) {
  const plum = variant === 'plum'
  const [active, setActive] = useState(0)
  const refs = useRef([])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.38
      let best = 0
      let bestDist = Infinity
      refs.current.forEach((el, i) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        const d = Math.abs(r.top + r.height / 2 - line)
        if (d < bestDist) {
          bestDist = d
          best = i
        }
      })
      setActive(best)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [steps.length])

  return (
    <Section tone={tone} overflow="clip">
      {dots && <CornerDots position="bottom-left" color={tone === 'grey' ? '#d0d0d0' : undefined} {...dots} />}
      <Container className="flex flex-col gap-[32px] lg:flex-row lg:items-start lg:gap-[16px]">
        <div className="w-full shrink-0 lg:sticky lg:top-[120px] xl:top-[160px] lg:w-[360px] xl:w-[536px] lg:self-start">
          <SectionHeading title={title} titleClassName="max-w-[460px]" />
        </div>

        <ol className="flex w-full max-w-[759px] flex-col">
          {steps.map((step, i) => {
            const on = i === active
            const last = i === steps.length - 1
            const connector = last
              ? ''
              : plum
                ? 'before:absolute before:top-[40px] before:bottom-0 before:left-[18.5px] before:w-[3px] before:bg-[repeating-linear-gradient(180deg,#797979_0_2px,transparent_2px_4px)] md:before:top-[50px] md:before:left-[23.5px]'
                : 'before:absolute before:top-[40px] before:bottom-0 before:left-[20px] before:border-l before:border-dashed before:border-[#b9b9b7] md:before:top-[50px] md:before:left-[25px]'
            const idle = plum ? 'border-[#dbdbd8] bg-[#f6f6f6] text-black hover:border-[#2c0e37]/40' : `border-[#d8d7d5] text-black hover:border-[#bdbdbb] ${tone === 'grey' ? 'bg-[#f7f7f7]' : 'bg-white'}`
            return (
              <Reveal as="li" key={step.id ?? step.title} delay={0.1 + i * 0.15} className={`relative flex gap-[20px] md:gap-[40px] ${connector}`}>
                <button
                  type="button"
                  ref={(el) => {
                    refs.current[i] = el
                  }}
                  onClick={() => setActive(i)}
                  aria-current={on ? 'step' : undefined}
                  aria-label={step.title ? `Step ${pad(i + 1)}: ${step.title}` : `Step ${pad(i + 1)}`}
                  className={`relative z-[1] flex size-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full border font-sans text-[15px] leading-[21px] font-normal transition-colors duration-300 md:size-[50px] md:text-[18px] ${
                    on ? (plum ? 'border-[#dbdbd8] bg-[#2c0e37] text-white' : 'border-[#141412] bg-[#141412] text-white') : idle
                  }`}
                >
                  {pad(i + 1)}
                </button>
                <div className={`flex flex-1 flex-col gap-[10px] pb-[32px] transition-colors duration-300 ${plum ? 'md:gap-[14px]' : 'md:gap-[16px]'} md:pb-[40px] ${on ? 'text-[#3a3a36]' : 'text-[#bcbcbc]'}`}>
                  {step.title && <h3 className={`font-sans text-[22px] leading-[28px] md:text-[28px] md:leading-[36px] ${plum ? 'font-medium' : 'font-normal'}`}>{step.title}</h3>}
                  <p className={`font-sans text-[16px] font-normal ${plum ? 'leading-[22px] md:text-[20px] md:leading-[24px]' : 'leading-[24px] tracking-[-0.3px] md:text-[18px] md:leading-[28px]'}`}>{step.copy}</p>
                </div>
              </Reveal>
            )
          })}
        </ol>
      </Container>
    </Section>
  )
}
