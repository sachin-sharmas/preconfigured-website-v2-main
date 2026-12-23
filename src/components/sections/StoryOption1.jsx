import Link from 'next/link'
import Image from 'next/image'
import Reveal from '@/components/ui/Reveal.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import StoryOption1Nav from '@/components/sections/StoryOption1Nav.jsx'
import { ArrowLeft } from '@/components/ui/Icons.jsx'
import { getStoryOption1, STORY_OPTION1_LABELS } from '@/content/story-option1.js'

// Customer story layout option 1 (Figma 3002:787): title + stat band + photo, then an "On this page"
// rail beside the article, a callout, a pull quote, highlight cards and the other stories.
const GREY_LINE = 'border-[#61605e]/20' // stats grid rules and highlight card borders
const BODY = 'font-display text-[17px] leading-[26px] font-normal text-[#61605e] md:text-[20px] md:leading-[26px]'
const H2 = 'font-display text-[28px] leading-[34px] font-medium text-[#020618] md:text-[40px] md:leading-[44px]'

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function QuoteIcon({ className = '' }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16 3C15.4696 3 14.9609 3.21071 14.5858 3.58579C14.2107 3.96086 14 4.46957 14 5V11C14 11.5304 14.2107 12.0391 14.5858 12.4142C14.9609 12.7893 15.4696 13 16 13C16.2652 13 16.5196 13.1054 16.7071 13.2929C16.8946 13.4804 17 13.7348 17 14V15C17 15.5304 16.7893 16.0391 16.4142 16.4142C16.0391 16.7893 15.5304 17 15 17C14.7348 17 14.4804 17.1054 14.2929 17.2929C14.1054 17.4804 14 17.7348 14 18V20C14 20.2652 14.1054 20.5196 14.2929 20.7071C14.4804 20.8946 14.7348 21 15 21C16.5913 21 18.1174 20.3679 19.2426 19.2426C20.3679 18.1174 21 16.5913 21 15V5C21 4.46957 20.7893 3.96086 20.4142 3.58579C20.0391 3.21071 19.5304 3 19 3H16Z" />
      <path d="M5 3C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V11C3 11.5304 3.21071 12.0391 3.58579 12.4142C3.96086 12.7893 4.46957 13 5 13C5.26522 13 5.51957 13.1054 5.70711 13.2929C5.89464 13.4804 6 13.7348 6 14V15C6 15.5304 5.78929 16.0391 5.41421 16.4142C5.03914 16.7893 4.53043 17 4 17C3.73478 17 3.48043 17.1054 3.29289 17.2929C3.10536 17.4804 3 17.7348 3 18V20C3 20.2652 3.10536 20.5196 3.29289 20.7071C3.48043 20.8946 3.73478 21 4 21C5.5913 21 7.11742 20.3679 8.24264 19.2426C9.36786 18.1174 10 16.5913 10 15V5C10 4.46957 9.78929 3.96086 9.41421 3.58579C9.03914 3.21071 8.53043 3 8 3H5Z" />
    </svg>
  )
}

function CheckIcon({ className = '' }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path d="M18.33 5.5 8.25 15.58 3.67 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Stats({ stats }) {
  return (
    <ul className={`grid grid-cols-2 border-t ${GREY_LINE} lg:grid-cols-4`}>
      {stats.map((stat) => (
        <li key={stat.value} className={`flex flex-col gap-[10px] border-b ${GREY_LINE} p-[16px] odd:border-r md:gap-[14px] md:p-[20px] lg:border-r lg:last:border-r-0`}>
          <p className="font-display text-[28px] leading-[32px] font-medium whitespace-nowrap text-orange md:text-[36px] md:leading-[40px]">{stat.value}</p>
          <p className="font-display text-[15px] leading-[19px] font-normal text-[#141412] md:pt-[4px] md:text-[18px] md:leading-[20px]">{stat.label}</p>
        </li>
      ))}
    </ul>
  )
}

function Highlights({ items }) {
  return (
    <ul className="mt-[16px] grid grid-cols-1 gap-[12px] sm:grid-cols-2">
      {/* an item is { lead, text } (lead set in medium weight) or a plain sentence */}
      {items.map((item) => (
        <li key={typeof item === 'string' ? item : item.lead + item.text} className={`flex items-start sm:min-h-[74px] gap-[12px] rounded-[6px] border ${GREY_LINE} p-[16px]`}>
          <CheckIcon className="mt-[-1px] shrink-0 text-orange" />
          <p className="font-display text-[16px] leading-[20px] font-normal text-[#020618] md:text-[18px]">
            {typeof item === 'string' ? (
              item
            ) : (
              <>
                <span className="font-medium">{item.lead}</span> — {item.text}
              </>
            )}
          </p>
        </li>
      ))}
    </ul>
  )
}

function StorySection({ section }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-[96px] pt-[40px] md:scroll-mt-[120px] md:pt-[48px] xl:scroll-mt-[140px]">
      <Reveal as="h2" id={`${section.id}-title`} className={H2}>{section.heading}</Reveal>

      {section.paragraphs?.length > 0 && (
        <Reveal className="mt-[16px] flex flex-col gap-[16px]">
          {section.paragraphs.map((text) => (
            <p key={text} className={BODY}>{text}</p>
          ))}
        </Reveal>
      )}

      {section.highlights?.length > 0 && (
        <Reveal>
          <Highlights items={section.highlights} />
        </Reveal>
      )}

      {section.after?.length > 0 && (
        <Reveal className="mt-[24px] flex flex-col gap-[16px]">
          {section.after.map((text) => (
            <p key={text} className={BODY}>{text}</p>
          ))}
        </Reveal>
      )}

      {section.callout && (
        <Reveal className="mt-[40px] rounded-[6px] bg-[#f6f6f6] p-[20px] md:mt-[48px] md:p-[24px]">
          <p className="font-display text-[17px] leading-[26px] font-normal text-[#020618] md:text-[18px] md:leading-[28px]">{section.callout}</p>
        </Reveal>
      )}

      {section.quote && (
        <Reveal as="figure" className="mt-[40px] border-l-4 border-orange pl-[20px] md:mt-[48px] md:pl-[24px]">
          {/* turned into an opening “ */}
          <QuoteIcon className="text-orange" />
          <blockquote className="pt-[12px] font-display text-[20px] leading-[29px] font-normal text-[#020618] md:text-[24px] md:leading-[33px] md:font-light">
            <p>{section.quote.text}</p>
          </blockquote>
          {section.quote.attribution && (
            <figcaption className="pt-[12px] font-display text-[15px] leading-[20px] font-normal text-[#61605e] md:text-[18px]">{section.quote.attribution}</figcaption>
          )}
        </Reveal>
      )}
    </section>
  )
}

export default function StoryOption1({ story, related = [], page }) {
  const content = getStoryOption1(story.slug) ?? {}
  const title = content.title ?? story.headline ?? story.title
  const image = content.image ?? { src: story.hero.image, alt: story.hero.alt }
  const intro = content.intro ?? story.intro
  const sections = (content.sections ?? story.sections).map((section) => ({ ...section, id: section.id ?? slugify(section.heading) }))
  const stats = content.stats ?? []
  const others = related.filter((item) => item.sections)
  const moreLabel = page?.moreLabel ?? STORY_OPTION1_LABELS.moreStories

  return (
    <main>
      <div className="mx-auto w-full max-w-[1152px] px-[20px] pt-[104px] pb-[72px] md:px-[40px] md:pt-[136px] md:pb-[96px] xl:pt-[168px] lg:px-[24px]">
        <Reveal as="nav" aria-label="Breadcrumb">
          <Link
            href={page?.backHref ?? '/customers'}
            className="group -my-[10px] inline-flex items-center gap-[8px] py-[10px] font-display text-[18px] leading-[20px] font-medium text-[#61605e] transition-colors duration-200 hover:text-orange md:text-[20px]"
          >
            <ArrowLeft className="shrink-0 transition-transform duration-200 group-hover:-translate-x-[3px]" />
            {page?.backLabel ?? 'Customers'}
          </Link>
        </Reveal>

        <Reveal as="h1" delay={0.05} className="mt-[16px] max-w-[1026px] font-display text-[28px] leading-[34px] font-normal text-[#020618] md:text-[40px] md:leading-[45px]">
          {title}
        </Reveal>

        {stats.length > 0 && (
          <Reveal delay={0.1} className="mt-[24px] md:mt-[32px]">
            <Stats stats={stats} />
          </Reveal>
        )}

        <Reveal delay={0.15} className="relative mt-[24px] aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#141413] sm:aspect-[16/9] md:mt-[40px] md:aspect-[1104/473]">
          <Image src={image.src} alt={image.alt ?? ''} fill preload placeholder="blur" sizes="(min-width: 1152px) 1104px, 100vw" className="object-cover object-[60%_50%] md:object-center" />
        </Reveal>

        <div className="mt-[40px] md:mt-[60px] lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-x-[48px]">
          <aside className="hidden lg:block">
            <div className="sticky top-[120px] xl:top-[160px]">
              <StoryOption1Nav label={STORY_OPTION1_LABELS.onThisPage} items={sections.map((s) => ({ id: s.id, label: s.heading }))} />
            </div>
          </aside>

          <article className="min-w-0">
            <div className="max-w-[672px]">
              <Reveal className="flex flex-col gap-[16px]">
                {(Array.isArray(intro) ? intro : [intro]).map((text) => (
                  <p key={text} className="font-display text-[17px] leading-[26px] font-normal text-[#61605e] md:text-[20px] md:leading-[29px]">{text}</p>
                ))}
              </Reveal>
              {sections.map((section) => (
                <StorySection key={section.id} section={section} />
              ))}
            </div>

            {others.length > 0 && (
              <Reveal as="aside" aria-label={moreLabel} className="max-w-[856px] pt-[56px] md:pt-[64px]">
                <p className="font-display text-[16px] leading-[20px] font-normal text-[#61605e] md:text-[18px]">{moreLabel}</p>
                <ul className="mt-[12px] flex flex-col gap-[12px]">
                  {others.map((item) => (
                    <li key={item.slug}>
                      {item.linked === false ? (
                        // a story without a page yet: shown, not clickable
                        <div className="flex min-h-[54px] items-center rounded-[6px] border border-transparent bg-[#f6f6f6] p-[20px] font-display text-[17px] leading-[26px] font-normal text-[#020618] md:p-[24px] md:text-[18px] md:leading-[28px]">
                          <span>{item.headline ?? item.title}</span>
                        </div>
                      ) : (
                        // styled like the section callout (grey #f6f6f6 box); hover: white fill, grey border
                        <Link
                          href={item.href}
                          className="flex min-h-[54px] items-center rounded-[6px] border border-transparent bg-[#f6f6f6] p-[20px] font-display text-[17px] leading-[26px] font-normal text-[#020618] transition-colors duration-200 hover:border-[#61605e]/20 hover:bg-white md:p-[24px] md:text-[18px] md:leading-[28px]"
                        >
                          <span>{item.headline ?? item.title}</span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </article>
        </div>
      </div>
      <CtaBanner />
    </main>
  )
}
