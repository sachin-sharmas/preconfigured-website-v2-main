import Image from 'next/image'
import { Section, Container } from '@/components/ui/Section.jsx'
import Reveal from '@/components/ui/Reveal.jsx'

export default function BackersGrid({ title, intro, logos = [], people = [] }) {
  return (
    <Section tone="smoke">
      <Container className="flex flex-col items-start">
        <div className="flex w-full flex-col gap-[24px] xl:flex-row xl:items-start xl:justify-between xl:gap-[16px]">
          <Reveal className="flex max-w-[648px] flex-col">
            <h2 className="font-sans text-[28px] leading-[34px] font-medium text-[#141413] md:text-[40px] md:leading-[50px]">{title}</h2>
            {intro && <p className="pt-[12px] font-sans text-[16px] leading-[22px] font-normal text-[#61605e] md:pt-[20px] md:text-[20px] md:leading-[24px]">{intro}</p>}
          </Reveal>
          {logos.length > 0 && (
            <Reveal as="ul" delay={0.1} className="grid w-full grid-cols-2 gap-[12px] md:gap-[16px] xl:flex xl:w-auto xl:shrink-0" aria-label="Investors">
              {logos.map((logo) => (
                <li key={logo.name} className="flex h-[88px] items-center justify-center rounded-[6px] bg-[#dcdcdc] px-[20px] md:h-[113px] xl:w-[318px]">
                  <Image src={logo.src} alt={logo.name} width={170} height={66} className="h-auto w-[130px] object-contain md:w-[170px]" />
                </li>
              ))}
            </Reveal>
          )}
        </div>

        <ul className="mt-[32px] grid w-full grid-cols-1 gap-[16px] md:mt-[40px] md:grid-cols-2 xl:grid-cols-4">
          {people.map((person, i) => (
            <Reveal as="li" key={person.name} delay={0.1 + i * 0.15} className="flex flex-col rounded-[6px] bg-white px-[24px] py-[24px] md:min-h-[178px] md:px-[28px] md:py-[32px]">
              <h3 className="font-sans text-[24px] leading-[32px] font-medium text-[#222222] md:text-[30px] md:leading-[42px]">{person.name}</h3>
              <p className="mt-[8px] font-sans text-[16px] leading-[24px] font-light text-[#222222] md:mt-[12px] md:text-[20px] md:leading-[30px]">{person.role}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
