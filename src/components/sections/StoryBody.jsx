import Link from 'next/link'
import Image from 'next/image'
import { Section, Container } from '@/components/ui/Section.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import { ArrowRight, Check } from '@/components/ui/Icons.jsx'

export default function StoryBody({ story, related = [], moreLabel = 'More customer stories', backLabel = 'Customers', backHref = '/customers' }) {
  const paragraph = 'font-sans text-[17px] leading-[26px] font-normal text-[#222222] md:text-[20px] md:leading-[30px]'

  return (
    <Section overflow="clip">
      {/* overflow-clip, not hidden: the sidebar is position: sticky (see CLAUDE.md) */}
      <Container className="flex flex-col gap-[48px] lg:flex-row lg:items-start lg:justify-between lg:gap-[40px]">
        <article className="flex w-full flex-col gap-[32px] md:gap-[40px] lg:w-[58%] xl:w-[57.85%]">
          <Reveal className="flex flex-col gap-[24px] border-b border-[#bfbfbf] pb-[32px] md:gap-[30px] md:pb-[40px]">
            {(Array.isArray(story.intro) ? story.intro : [story.intro]).map((text) => (
              <p key={text} className={paragraph}>{text}</p>
            ))}
          </Reveal>

          {story.sections.map((section) => (
            <Reveal as="section" key={section.heading} className="flex flex-col gap-[12px] border-b border-[#bfbfbf] pb-[32px] last:border-b-0 last:pb-0 md:pb-[40px]">
              <h2 className="font-sans text-[28px] leading-[34px] font-medium text-[#141413] md:text-[40px] md:leading-[50px]">{section.heading}</h2>

              {section.highlights?.length > 0 && (
                <ul className="my-[12px] grid grid-cols-1 gap-[16px] md:my-[20px] md:grid-cols-2 md:gap-x-[41px] md:gap-y-[20px]">
                  {section.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-[12px] bg-[#f9f7fa] p-[12px]">
                      <Check size={20} strokeWidth={1.67} className="mt-[2px] shrink-0 text-[#690375]" />
                      <span className="font-sans text-[15px] leading-[22px] font-medium text-[#141412]">{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.paragraphs?.length > 0 && (
                <div className="flex flex-col gap-[24px] md:gap-[30px]">
                  {section.paragraphs.map((text) => (
                    <p key={text} className={paragraph}>{text}</p>
                  ))}
                </div>
              )}
            </Reveal>
          ))}
        </article>

        <Reveal as="aside" delay={0.2} className="flex w-full flex-col gap-[16px] lg:sticky lg:top-[120px] lg:w-[37%] xl:w-[32.24%] lg:self-start" aria-label={moreLabel}>
          <p className="pb-[8px] font-sans text-[18px] leading-[24px] font-medium text-[#61605e] md:text-[20px]">{moreLabel}</p>
          {related.map((item) => (
            <Link
              key={item.slug ?? item.title}
              href={item.href}
              className="flex items-center gap-[14px] border border-[#d8d7d5] bg-white p-[12px] transition-colors md:gap-[18px] md:p-[14px] lg:gap-[14px] lg:p-[12px] xl:gap-[18px] xl:p-[14px] duration-200 hover:border-purple"
            >
              <span className="relative h-[60px] w-[80px] shrink-0 md:h-[72px] md:w-[96px] lg:h-[60px] lg:w-[80px] xl:h-[72px] xl:w-[96px] overflow-hidden bg-[#141413]">
                <Image src={item.image} alt={item.alt ?? ''} fill sizes="96px" className={`object-cover ${item.thumbPosition ?? ''}`} />
              </span>
              <span className="font-sans text-[16px] leading-[21px] font-medium text-[#141412] md:text-[18px] md:leading-[22px]">{item.title}</span>
            </Link>
          ))}
          <Link href={backHref} className="group -my-[8px] inline-flex items-center gap-[20px] self-start py-[8px] font-sans text-[18px] leading-[24px] font-medium text-[#61605e] transition-colors hover:text-purple md:text-[20px]">
            {backLabel}
            <ArrowRight className="transition-transform duration-200 group-hover:translate-x-[3px]" />
          </Link>
        </Reveal>
      </Container>
    </Section>
  )
}
