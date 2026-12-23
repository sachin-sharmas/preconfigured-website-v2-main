'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import SplitLines from '@/components/ui/SplitLines.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import { Section, Container } from '@/components/ui/Section.jsx'
import RoundButton from '@/components/ui/RoundButton.jsx'
import Button from '@/components/ui/Button.jsx'
import DotGrid from '@/components/ui/DotGrid.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import { STORIES } from '@/content/customer-stories.js'

// the stories (title, card photo, link) live in content/customer-stories.js, shared with /customers/<slug>
export { STORIES }

export default function CaseStudies({
  title = 'Deployed in the real world',
  intro = 'Field tested in complex manufacturing operations full of exceptions and real consequences when things go wrong.',
  stories = STORIES,
  titleClassName = '',
  dotsFade = false,
  cardTitleClassName = '',
}) {
  const [index, setIndex] = useState(0)
  const [shift, setShift] = useState(0)
  const [step, setStep] = useState(0)
  const [rowVisible, setRowVisible] = useState(false)
  const viewportRef = useRef(null)
  const rowRef = useRef(null)
  // one card per click, but never past the point where the last card meets the content edge
  const maxIndex = step > 0 ? Math.max(0, Math.ceil(shift / step - 0.01)) : 0
  const prev = () => setIndex((i) => Math.max(0, i - 1))
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1))
  // touch: a horizontal swipe on the cards moves one story (vertical drags still scroll the page)
  const touch = useRef(null)
  const onTouchStart = (e) => {
    const t = e.touches[0]
    touch.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e) => {
    const start = touch.current
    touch.current = null
    if (!start) return
    const t = e.changedTouches[0]
    const dx = t.clientX - start.x
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(t.clientY - start.y)) return
    if (dx < 0) next()
    else prev()
  }

  useEffect(() => {
    const row = rowRef.current
    if (!row) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setRowVisible(true)
      io.disconnect()
    }, { threshold: 0.2 })
    io.observe(row)
    return () => io.disconnect()
  }, [])

  useLayoutEffect(() => {
    const measure = () => {
      const viewport = viewportRef.current
      const row = rowRef.current
      if (!viewport || !row) return
      // slide so the last card ends at the content's right edge (the row itself bleeds to the screen edge)
      const container = viewport.parentElement
      const cs = getComputedStyle(container)
      const contentWidth = container.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      setShift(Math.max(0, row.scrollWidth - contentWidth))
      const first = row.firstElementChild
      setStep(first ? first.offsetWidth + parseFloat(getComputedStyle(row).columnGap || 0) : 0)
    }
    measure()
    // re-measure whenever the row or its container changes size (late-loading CSS or fonts, window resize),
    // otherwise a measurement taken before styles apply leaves both arrows disabled
    const ro = new ResizeObserver(measure)
    ro.observe(rowRef.current)
    ro.observe(viewportRef.current.parentElement)
    return () => ro.disconnect()
  }, [])

  const arrows = (
    <>
      <RoundButton direction="prev" onClick={prev} disabled={index === 0} aria-label="Previous story" />
      <RoundButton direction="next" onClick={next} disabled={index === maxIndex} aria-label="Next story" />
    </>
  )
  // md:-mr-[24px] pulls the arrows 24px past the gutter (to the red guide line in image-3.png); remove it to put them back on the 64px gutter
  const desktopArrows = <div className="hidden shrink-0 gap-[12px] md:-mr-[24px] md:flex">{arrows}</div>

  return (
    <Section>
      <Container>
        <Reveal className="flex flex-col">
          {intro ? (
            <>
              <h2 className={`font-display text-[28px] leading-[34px] font-medium text-[#141413] md:text-[40px] md:leading-[50px] ${titleClassName}`}>{title}</h2>
              <div className="flex flex-col gap-6 pt-[12px] md:flex-row md:items-end md:justify-between md:pt-[20px]">
                <p className="md:max-w-[60%] font-display text-[16px] leading-[22px] font-normal text-[#61605e] md:text-[20px] md:leading-[24px]">{intro}</p>
                {desktopArrows}
              </div>
            </>
          ) : (
            // no paragraph: the arrows sit level with the bottom of the heading
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 className={`max-w-[760px] font-display text-[28px] leading-[34px] font-medium text-[#141413] md:text-[40px] md:leading-[50px] ${titleClassName}`}>{title}</h2>
              {desktopArrows}
            </div>
          )}
        </Reveal>

        <div
          ref={viewportRef}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className={`w-[calc(100%+20px)] touch-pan-y overflow-hidden md:w-[calc(50vw+50%)] ${intro ? 'mt-[28px] md:mt-[40px]' : 'mt-[32px] md:mt-[56px]'}`}
        >
          <ul
            ref={rowRef}
            className="flex w-max gap-[16px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${Math.min(index * step, shift)}px)` }}
          >
            {stories.map((story, i) => (
              <li
                key={`${story.title}-${i}`}
                className="relative h-[340px] w-[300px] shrink-0 overflow-hidden bg-plum md:h-[579px] md:w-[537px]"
                style={{
                  opacity: rowVisible ? 1 : 0,
                  transform: rowVisible ? 'none' : 'translateY(28px)',
                  transition: `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 0.2}s, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 0.2}s`,
                }}
              >
                {/* the gradient behind the title is part of the image (exported from Figma) */}
                <Image src={story.cardImage} alt={story.alt} fill sizes="(min-width: 768px) 537px, 300px" className={`object-cover ${story.pos ?? ''}`} />
                {/* padding lives on the wrapper: SplitLines measures its line breaks at its own width */}
                <div className="absolute inset-x-0 top-0 p-[20px] md:p-[32px]">
                  <SplitLines
                    as="h3"
                    text={story.title}
                    effect="rise"
                    step={0.08}
                    delay={i * 0.2}
                    visible={rowVisible}
                    className={`font-display text-[20px] leading-[28px] font-medium text-white md:text-[30px] md:leading-[42px] ${cardTitleClassName}`}
                  />
                </div>
                {story.linked === false ? (
                  // shown like the others but not clickable (no page yet): no link, no hover, default cursor
                  <Button as="span" size="sm" font="display" variant="plain" className="pointer-events-none absolute bottom-[20px] left-[20px] cursor-default md:bottom-[32px] md:left-[32px]">
                    Read the story
                  </Button>
                ) : (
                  <Button href={story.href} size="sm" font="display" variant="plain" className="absolute bottom-[20px] left-[20px] md:bottom-[32px] md:left-[32px]">
                    Read the story
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* phone-only arrows under the cards. To revert: delete this block and change the desktop arrows wrapper
            above back to "flex shrink-0 gap-[12px] md:-mr-[24px]" */}
        <div className="mt-[24px] flex gap-[12px] md:hidden">{arrows}</div>
      </Container>
    </Section>
  )
}
