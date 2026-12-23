import Image from 'next/image'
import { Section, Container } from '@/components/ui/Section.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import { ExternalLink } from '@/components/ui/Icons.jsx'

/**
 * PeopleCards — "Who you'll meet" on the event pages (Figma Event 9 2909:3917): three white cards with a 1px
 * #61605E@50% border, 12px padding: a 102×124 photo, name (500 24/23), role (400 18/22 #61605E) and a blue LinkedIn
 * link. `people`: [{ name, role, image, linkedin }]; with no `linkedin` URL the label shows without a link.
 */
export default function PeopleCards({ title, people = [], linkedInLabel = 'LinkedIn' }) {
  return (
    <Section>
      <CornerDots position="top-right" width={424} height={130} />
      <Container>
        <Reveal as="h2" className="font-sans text-[28px] leading-[34px] font-medium text-[#141413] md:text-[40px] md:leading-[50px]">
          {title}
        </Reveal>
        <ul className="mt-[24px] grid grid-cols-1 gap-[16px] md:mt-[40px] md:grid-cols-2 lg:grid-cols-3">
          {people.map((person, i) => {
            const linkClass = 'inline-flex items-center gap-[8px] font-sans text-[16px] leading-[20px] font-normal text-[#578ad4] md:text-[18px]'
            return (
              <Reveal as="li" key={person.name} delay={0.1 + i * 0.15} className="flex items-center gap-[18px] rounded-[6px] border border-[#61605e]/50 bg-white p-[12px]">
                <div className="relative h-[124px] w-[102px] shrink-0 overflow-hidden bg-[#f6f6f6]">
                  <Image src={person.image} alt={person.name} fill sizes="102px" className="object-cover" />
                </div>
                <div className="flex min-w-0 flex-col gap-[6px]">
                  <h3 className="font-sans text-[20px] leading-[23px] font-medium text-[#141412] md:text-[24px]">{person.name}</h3>
                  <p className="pt-[6px] font-sans text-[16px] leading-[22px] font-normal text-[#61605e] md:text-[18px]">{person.role}</p>
                  <div className="pt-[6px]">
                    {person.linkedin ? (
                      <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className={`${linkClass} hover:underline`}>
                        {linkedInLabel}
                        <ExternalLink />
                      </a>
                    ) : (
                      <span className={linkClass}>
                        {linkedInLabel}
                        <ExternalLink />
                      </span>
                    )}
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
