import Link from 'next/link'
import Image from 'next/image'
import Reveal from '@/components/ui/Reveal.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import { ArrowLeft } from '@/components/ui/Icons.jsx'
import { getStoryOption2, STORY_OPTION2_LABELS } from '@/content/story-option2.js'

// Customer story layout option 2 (Figma 3006:1133): title + wide photo, then the article beside an
// "At a glance" card and the other stories; week timeline, stat cards and a numbered "What's next".
const LINE = 'border-[#f2d2e8]' // magenta @27% on white
const INK = 'text-[#020618]'
const GREY = 'text-[#61605e]'
const BODY = `font-display text-[17px] leading-[26px] md:text-[18px] ${GREY}`
const H2 = `font-display text-[28px] leading-[34px] md:text-[40px] md:leading-[45px] ${INK}`

function Glance({ items, className = '' }) {
  if (!items?.length) return null
  return (
    <div className={`flex flex-col rounded-[8px] border border-[#e5e5e5] bg-white p-[20px] md:p-[24px] ${className}`}>
      <p className={`font-display text-[14px] leading-[20px] tracking-[0.04em] uppercase md:text-[16px] ${GREY}`}>{STORY_OPTION2_LABELS.glance}</p>
      <dl className="mt-[16px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-1">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-[2px]">
            <dt className={`font-display text-[14px] leading-[18px] ${GREY}`}>{item.label}</dt>
            <dd className={`font-display text-[16px] leading-[22px] ${INK}`}>{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Timeline({ steps }) {
  if (!steps?.length) return null
  return (
    <ol className="relative mt-[12px] grid grid-cols-2 gap-x-[20px] gap-y-[28px] sm:grid-cols-4 sm:gap-x-[12px]">
      {/* the rule behind the dots (one per row on phones) */}
      <span className="pointer-events-none absolute top-[5px] right-0 left-0 hidden h-[2px] bg-[#e5e5e5] sm:block" aria-hidden="true" />
      {steps.map((step, i) => {
        const last = i === steps.length - 1
        return (
          <li key={step.label} className="relative flex flex-col">
            <span className={`absolute top-[5px] left-0 h-[2px] bg-[#e5e5e5] sm:hidden ${i % 2 ? 'right-0' : 'right-[-20px]'}`} aria-hidden="true" />
            <span className={`relative z-[1] h-[12px] w-[12px] rounded-full ${last ? 'bg-orange' : 'bg-plum'}`} aria-hidden="true" />
            <span className={`mt-[14px] font-display text-[18px] leading-[22px] ${INK}`}>{step.label}</span>
            <span className={`mt-[8px] font-display text-[15px] leading-[20px] md:text-[16px] ${GREY}`}>{step.text}</span>
          </li>
        )
      })}
    </ol>
  )
}

function Stats({ stats }) {
  if (!stats?.length) return null
  return (
    <ul className="mt-[8px] grid grid-cols-1 gap-[12px] sm:grid-cols-2 md:gap-[16px]">
      {stats.map((stat, i) => (
        <Reveal
          as="li"
          key={stat.value}
          delay={i * 0.08}
          className={`flex min-h-[120px] flex-col justify-center rounded-[6px] p-[20px] md:min-h-[140px] md:p-[24px] ${stat.featured ? 'bg-plum' : 'bg-[#f6f6f6]'}`}
        >
          <span className={`font-display text-[40px] leading-[46px] md:text-[52px] md:leading-[58px] ${stat.featured ? 'text-orange' : INK}`}>{stat.value}</span>
          <span className={`mt-[6px] font-display text-[15px] leading-[20px] md:text-[16px] ${stat.featured ? 'text-white/90' : GREY}`}>{stat.label}</span>
        </Reveal>
      ))}
    </ul>
  )
}

function Highlights({ items }) {
  if (!items?.length) return null
  return (
    <ul className="flex flex-col gap-[8px]">
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-[8px] font-display text-[15px] leading-[20px] md:text-[14px] ${INK}`}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-[2px] shrink-0 text-orange md:mt-[2px]" aria-hidden="true">
            <path d="M13.333 4 6 11.333 2.667 8" stroke="currentColor" strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  )
}

function Quote({ text }) {
  if (!text) return null
  return (
    <figure className="mt-[16px] border-l-[4px] border-orange py-[2px] pl-[20px] md:mt-[24px] md:pl-[24px]">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-orange" aria-hidden="true">
        {/* same quote mark as the option-1 story (Figma Icon.svg) */}
        <path d="M16 3C15.4696 3 14.9609 3.21071 14.5858 3.58579C14.2107 3.96086 14 4.46957 14 5V11C14 11.5304 14.2107 12.0391 14.5858 12.4142C14.9609 12.7893 15.4696 13 16 13C16.2652 13 16.5196 13.1054 16.7071 13.2929C16.8946 13.4804 17 13.7348 17 14V15C17 15.5304 16.7893 16.0391 16.4142 16.4142C16.0391 16.7893 15.5304 17 15 17C14.7348 17 14.4804 17.1054 14.2929 17.2929C14.1054 17.4804 14 17.7348 14 18V20C14 20.2652 14.1054 20.5196 14.2929 20.7071C14.4804 20.8946 14.7348 21 15 21C16.5913 21 18.1174 20.3679 19.2426 19.2426C20.3679 18.1174 21 16.5913 21 15V5C21 4.46957 20.7893 3.96086 20.4142 3.58579C20.0391 3.21071 19.5304 3 19 3H16Z" />
        <path d="M5 3C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V11C3 11.5304 3.21071 12.0391 3.58579 12.4142C3.96086 12.7893 4.46957 13 5 13C5.26522 13 5.51957 13.1054 5.70711 13.2929C5.89464 13.4804 6 13.7348 6 14V15C6 15.5304 5.78929 16.0391 5.41421 16.4142C5.03914 16.7893 4.53043 17 4 17C3.73478 17 3.48043 17.1054 3.29289 17.2929C3.10536 17.4804 3 17.7348 3 18V20C3 20.2652 3.10536 20.5196 3.29289 20.7071C3.48043 20.8946 3.73478 21 4 21C5.5913 21 7.11742 20.3679 8.24264 19.2426C9.36786 18.1174 10 16.5913 10 15V5C10 4.46957 9.78929 3.96086 9.41421 3.58579C9.03914 3.21071 8.53043 3 8 3H5Z" />
      </svg>
      <blockquote className={`mt-[4px] font-display text-[20px] leading-[28px] font-light md:text-[24px] md:leading-[33px] ${INK}`}>
        <p>{text}</p>
      </blockquote>
    </figure>
  )
}

function Numbered({ items }) {
  if (!items?.length) return null
  return (
    <ol className="flex flex-col lg:w-[calc(100%+236px)]">
      {items.map((text, i) => (
        <li key={text} className={`flex gap-[16px] border-b ${LINE} py-[16px] md:gap-[20px] md:py-[18px]`}>
          <span className="w-[30px] shrink-0 font-display text-[22px] leading-[28px] font-light text-orange md:text-[24px]">{String(i + 1).padStart(2, '0')}</span>
          <span className={`pt-[2px] font-display text-[16px] leading-[26px] md:text-[18px] ${GREY}`}>{text}</span>
        </li>
      ))}
    </ol>
  )
}

export default function StoryOption2({ story, related, page }) {
  const extra = getStoryOption2(story.slug) ?? {}
  const headline = extra.headline ?? story.headline ?? story.title
  const hero = extra.hero ?? story.hero
  const introCopy = extra.intro ?? story.intro
  const intro = Array.isArray(introCopy) ? introCopy : [introCopy]
  const sections = extra.sections ?? story.sections
  // other stories with a page, in the Figma sidebar order when the content file gives one
  const order = extra.related ?? []
  const rank = (item) => (order.includes(item.slug) ? order.indexOf(item.slug) : order.length)
  const others = related.filter((item) => item.sections).sort((a, b) => rank(a) - rank(b))

  return (
    <main>
      <section className="relative w-full overflow-clip bg-white pt-[100px] pb-[72px] md:pt-[136px] md:pb-[120px] xl:pt-[168px] lg:pb-[180px]">
        {/* the "What's next" list runs wider than the article, past the sidebar column (as in Figma) */}
        <div className="mx-auto w-full max-w-[1164px] px-[20px] md:px-[32px]">
          <Reveal as="nav" aria-label="Breadcrumb">
            <Link href={page.backHref} className={`group -my-[8px] inline-flex min-h-[40px] items-center gap-[10px] py-[8px] font-display text-[18px] leading-[24px] transition-colors hover:text-purple md:text-[20px] ${GREY}`}>
              <ArrowLeft className="shrink-0 transition-transform duration-200 group-hover:-translate-x-[3px]" />
              {page.backLabel}
            </Link>
          </Reveal>
          <Reveal as="h1" delay={0.1} className={`mt-[12px] max-w-[1025px] font-display text-[28px] leading-[34px] md:mt-[14px] md:text-[40px] md:leading-[45px] ${INK}`}>
            {headline}
          </Reveal>
          <Reveal delay={0.2} className="relative mt-[20px] aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#141413] sm:aspect-[16/9] md:mt-[24px] md:aspect-[1100/420]">
            <Image src={hero.image} alt={hero.alt} fill preload sizes="(min-width: 1164px) 1100px, 100vw" className={`object-cover ${hero.position ?? 'object-center'}`} />
          </Reveal>

          <div className="mt-[32px] flex flex-col gap-[48px] md:mt-[48px] lg:flex-row lg:items-start lg:justify-between lg:gap-[40px]">
            <article className="flex w-full min-w-0 flex-col gap-[40px] md:gap-[56px] lg:max-w-[754px]">
              <Reveal className="flex flex-col gap-[16px]">
                {intro.map((text) => (
                  <p key={text} className={`font-display text-[18px] leading-[27px] md:text-[20px] md:leading-[29px] ${GREY}`}>{text}</p>
                ))}
              </Reveal>

              {/* phones / tablets: the glance card sits under the intro */}
              <Glance items={extra.glance} className="lg:hidden" />

              {sections.map((section) => (
                <Reveal as="section" key={section.heading} className="flex flex-col gap-[16px]">
                  <h2 className={H2}>{section.heading}</h2>
                  {section.paragraphs && !section.stats && section.paragraphs.map((text) => <p key={text} className={BODY}>{text}</p>)}
                  <Timeline steps={section.timeline} />
                  <Stats stats={section.stats} />
                  <Highlights items={section.highlights} />
                  {section.stats && section.paragraphs?.map((text) => <p key={text} className={`mt-[8px] ${BODY}`}>{text}</p>)}
                  <Quote text={section.quote} />
                  <Numbered items={section.numbered} />
                </Reveal>
              ))}
            </article>

            <Reveal as="aside" delay={0.2} className="flex w-full flex-col lg:w-[260px] lg:shrink-0 xl:w-[298px]" aria-label={page.moreLabel}>
              <Glance items={extra.glance} className="hidden lg:flex" />
              {others.length > 0 && (
                <>
                  <p className={`font-display text-[16px] leading-[22px] lg:mt-[40px] ${GREY}`}>{page.moreLabel}</p>
                  <div className="mt-[12px] flex flex-col gap-[12px]">
                    {others.map((item) => {
                      const linked = item.linked !== false
                      const Tag = linked ? Link : 'div'
                      return (
                        <Tag
                          key={item.slug}
                          {...(linked ? { href: item.href } : {})}
                          // same as the option-1 "More customer stories" cards: grey #f6f6f6 box; hover: white fill, grey border
                          className={`flex items-center gap-[12px] rounded-[4px] border border-transparent bg-[#f6f6f6] p-[12px] font-display text-[15px] leading-[20px] ${INK} lg:text-[14px] lg:leading-[19px] ${linked ? 'transition-colors duration-200 hover:border-[#61605e]/20 hover:bg-white' : ''}`}
                        >
                          <span className="relative h-[48px] w-[64px] shrink-0 overflow-hidden rounded-[2px] bg-[#141413]">
                            <Image src={item.image} alt="" fill sizes="64px" className={`object-cover ${item.thumbPosition ?? item.pos ?? ''}`} />
                          </span>
                          <span>{item.title}</span>
                        </Tag>
                      )
                    })}
                  </div>
                </>
              )}
            </Reveal>
          </div>
        </div>
      </section>
      <CtaBanner />
    </main>
  )
}
