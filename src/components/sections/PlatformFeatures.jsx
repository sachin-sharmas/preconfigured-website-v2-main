import Image from 'next/image'
import { Section, Container } from '@/components/ui/Section.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'

export default function PlatformFeatures({ title, items = [], image, alt = '' }) {
  return (
    <Section padding="none" className="pt-[56px] pb-[64px] md:pt-[80px] md:pb-[140px]">
      <Container className="flex flex-col items-start">
        <Reveal as="h2" className="max-w-[646px] font-display text-[28px] leading-[34px] font-medium tracking-[-0.03em] text-black md:text-[40px] md:leading-[45px]">
          {title}
        </Reveal>

        <div className="mt-[32px] flex w-full flex-col items-start gap-[40px] md:mt-[60px] lg:flex-row lg:gap-[48px] xl:gap-[81px]">
          <ul className="flex w-full flex-col gap-[24px] md:gap-[32px] lg:w-[400px] lg:shrink-0 xl:w-[488px]">
            {items.map((item, i) => (
              <Reveal as="li" key={item.id ?? item.title} delay={0.2 + i * 0.15} className="flex flex-col gap-[8px] md:gap-[12px]">
                <h3 className="font-display text-[20px] leading-[26px] font-medium tracking-[-0.03em] text-[#222222] md:text-[24px] md:leading-[30px]">{item.title}</h3>
                <p className="font-display text-[16px] leading-[22px] font-normal text-[#61605e] md:text-[20px] md:leading-[24px]">{item.body}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2} className="relative aspect-[740/492] w-full overflow-hidden rounded-[6px] bg-mist lg:min-w-0 lg:flex-1">
            <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
