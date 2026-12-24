import { Section, Container } from '@/components/ui/Section.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import { Check, Fingerprint, Lock, Eye, Certificate } from '@/components/ui/Icons.jsx'

const ICONS = { fingerprint: Fingerprint, lock: Lock, eye: Eye, certificate: Certificate }

export default function PlatformSecurity({ title, badges = [], items = [] }) {
  return (
    <Section padding="none" className="bg-[#f6f6f6]! pt-[56px] pb-[56px] md:pt-[80px] md:pb-[64px]">
      <Container className="flex flex-col items-start">
        <div className="flex w-full flex-col gap-[20px] xl:flex-row xl:items-center xl:justify-between">
          <Reveal as="h2" className="font-display text-[28px] leading-[34px] font-medium tracking-[-0.03em] text-black md:text-[40px] md:leading-[45px]">
            {title}
          </Reveal>
          {badges.length > 0 && (
            <Reveal as="ul" delay={0.1} className="flex flex-wrap gap-[8px] md:gap-[14px]" aria-label="Certifications">
              {badges.map((badge) => (
                <li key={badge} className="flex h-[40px] items-center gap-[10px] rounded-full border border-[#61605e]/20 bg-white pr-[14px] pl-[10px] md:h-[44px] md:gap-[20px] md:pr-[20px] md:pl-[13px]">
                  <span className="flex size-[22px] items-center justify-center rounded-full bg-plum text-white md:size-[24px]">
                    <Check />
                  </span>
                  <span className="font-display text-[16px] leading-[20px] font-medium tracking-[-0.01em] text-plum md:text-[20px] md:leading-[24px]">{badge}</span>
                </li>
              ))}
            </Reveal>
          )}
        </div>

        <ul className="mt-[32px] grid w-full grid-cols-1 gap-[16px] md:mt-[48px] md:grid-cols-2 xl:grid-cols-4">
          {items.map((item, i) => {
            const Icon = ICONS[item.icon] ?? Fingerprint
            return (
              <Reveal as="li" key={item.id ?? item.title} delay={0.1 + i * 0.15} className="flex flex-col gap-[16px] rounded-[6px] bg-white p-[24px] md:gap-[24px] md:p-[28px]">
                <div className="flex items-start justify-between gap-[16px]">
                  <h3 className="font-display text-[20px] leading-[26px] font-normal tracking-[-0.03em] text-[#222222] md:text-[24px] md:leading-[30px] xl:max-w-[215px]">{item.title}</h3>
                  <Icon className="shrink-0" />
                </div>
                <p className="font-display xl:max-w-[257px] text-[16px] leading-[22px] font-normal text-[#61605e] md:text-[20px] md:leading-[24px]">{item.body}</p>
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
