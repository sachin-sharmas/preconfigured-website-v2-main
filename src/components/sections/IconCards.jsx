import { Section, Container } from '@/components/ui/Section.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import { Check, Fingerprint, Lock, Eye, Certificate } from '@/components/ui/Icons.jsx'

const ICONS = { fingerprint: Fingerprint, lock: Lock, eye: Eye, certificate: Certificate }

export default function IconCards({ title, badges = [], items = [], tone = 'grey' }) {
  return (
    <Section tone={tone}>
      <Container className="flex flex-col items-start">
        <div className="flex w-full flex-col gap-[20px] lg:flex-row lg:items-start lg:justify-between">
          <Reveal as="h2" className="max-w-[599px] font-sans text-[28px] leading-[34px] font-medium text-[#141413] md:text-[40px] md:leading-[50px]">
            {title}
          </Reveal>
          {badges.length > 0 && (
            <Reveal as="ul" delay={0.1} className="flex flex-wrap gap-[12px] lg:gap-[20px]" aria-label="Certifications">
              {badges.map((badge) => (
                <li key={badge} className="flex h-[40px] items-center gap-[12px] rounded-full border border-white bg-plum pr-[18px] pl-[10px] md:h-[44px] md:gap-[20px] md:pr-[20px] md:pl-[10px]">
                  <span className="flex size-[24px] items-center justify-center rounded-full bg-white text-black">
                    <Check />
                  </span>
                  <span className="font-sans text-[15px] leading-[20px] font-medium text-white md:text-[20px] md:leading-[24px]">{badge}</span>
                </li>
              ))}
            </Reveal>
          )}
        </div>

        <ul className="mt-[32px] grid w-full grid-cols-1 gap-[16px] md:mt-[40px] md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = ICONS[item.icon] ?? Fingerprint
            return (
              <Reveal as="li" key={item.id ?? item.title} delay={0.1 + i * 0.15} className="flex flex-col rounded-[6px] bg-white p-[24px] md:min-h-[320px] md:p-[28px]">
                <div className="flex items-start justify-between gap-[16px] md:min-h-[60px]">
                  <h3 className="max-w-[215px] font-sans text-[20px] leading-[26px] font-normal text-[#222222] md:text-[24px] md:leading-[30px]">{item.title}</h3>
                  <Icon className="mt-[2px] shrink-0 text-[#141413]" />
                </div>
                <p className="mt-[28px] max-w-[257px] font-sans text-[16px] leading-[24px] font-light text-[#222222] md:mt-[54px] md:text-[20px] md:leading-[30px]">{item.body}</p>
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
