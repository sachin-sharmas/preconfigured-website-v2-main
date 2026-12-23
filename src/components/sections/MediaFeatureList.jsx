import { Section, Container } from '@/components/ui/Section.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'

// variant "plain" (AI Readiness v2): Plus Jakarta copy, no dividers, 40px between items
export default function MediaFeatureList({ title, intro, media, mediaSide = 'left', align = 'center', dots = null, items = [], variant = 'default' }) {
  const right = mediaSide === 'right'
  const plain = variant === 'plain'
  return (
    <Section>
      {dots && <CornerDots {...dots} />}
      <Container className="flex flex-col items-start">
        <Reveal className="flex flex-col">
          <h2 className={`max-w-[646px] ${plain ? 'font-display' : 'font-sans'} text-[28px] leading-[34px] font-medium tracking-[-0.03em] text-black md:text-[40px] md:leading-[45px]`}>{title}</h2>
          {intro && <p className="max-w-[760px] pt-[12px] font-sans text-[16px] leading-[22px] font-normal text-[#61605e] md:pt-[24px] md:text-[20px] md:leading-[24px]">{intro}</p>}
        </Reveal>

        <div className={`mt-[32px] flex w-full flex-col items-start gap-[40px] md:mt-[60px] xl:flex-row xl:gap-[63px] ${align === 'start' ? 'xl:items-start' : 'xl:items-center'}`}>
          <div className={`w-full xl:w-[57%] xl:shrink-0 ${right ? 'xl:order-2' : ''}`}>{media}</div>

          <ul className={`flex w-full max-w-[506px] flex-col ${plain ? 'gap-[28px] md:gap-[40px]' : 'gap-[20px]'} xl:min-w-0 xl:flex-1 ${right ? 'xl:order-1' : ''}`}>
            {items.map((item, i) => (
              <Reveal as="li" key={item.id ?? item.title} delay={0.2 + i * 0.2} className={`flex flex-col gap-[12px] ${plain ? '' : 'border-b border-[#bfbfbf] pb-[20px]'}`}>
                <h3 className={plain ? 'font-display text-[20px] leading-[26px] font-medium tracking-[-0.03em] text-[#222222] md:text-[24px] md:leading-[30px]' : 'font-sans text-[20px] leading-[26px] font-normal text-[#222222] md:text-[24px] md:leading-[30px]'}>{item.title}</h3>
                <p className={plain ? 'font-display text-[16px] leading-[22px] font-normal text-[#61605e] md:text-[20px] md:leading-[24px]' : 'font-sans text-[16px] leading-[24px] font-light text-[#222222] md:text-[20px] md:leading-[30px]'}>{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  )
}
