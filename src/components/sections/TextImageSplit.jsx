import Image from 'next/image'
import { Section, Container } from '@/components/ui/Section.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'

const TONE = {
  dark: { section: 'black', bg: '', heading: 'text-white', body: 'text-white', dots: 'rgba(255,255,255,0.28)' },
  // the 30 Nov "New dark gradient" band (About founders, Figma 2909:1598)
  night: { section: 'night', bg: '', heading: 'text-white', body: 'text-white', dots: 'rgba(255,255,255,0.22)' },
  white: { section: 'white', bg: '', heading: 'text-[#141413]', body: 'text-[#61605e]', dots: undefined },
}

export default function TextImageSplit({ title, body, image, alt = '', tone = 'dark', imageSide = 'right' }) {
  const t = TONE[tone] ?? TONE.dark
  const right = imageSide === 'right'
  return (
    <Section tone={t.section} className={t.bg}>
      <Container className="flex flex-col gap-[32px] lg:grid lg:grid-cols-[minmax(0,647fr)_minmax(0,664fr)] lg:items-center lg:gap-[40px]">
        <Reveal className={`flex flex-col ${right ? '' : 'lg:order-2'}`}>
          <h2 className={`max-w-[565px] font-sans text-[28px] leading-[34px] font-medium md:text-[40px] md:leading-[50px] ${t.heading}`}>{title}</h2>
          {/* `body` is one paragraph or a list of them (20px apart) */}
          <div className={`mt-[20px] flex max-w-[538px] flex-col gap-[16px] font-sans text-[16px] leading-[24px] font-normal md:mt-[21px] md:gap-[20px] md:text-[20px] md:leading-[24px] ${t.body}`}>
            {(Array.isArray(body) ? body : [body]).map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.2} className={`relative aspect-[664/428] w-full overflow-hidden rounded-[6px] bg-[#2c0e37] ${right ? '' : 'lg:order-1'}`}>
          <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 664px, 100vw" className="object-cover" />
        </Reveal>
      </Container>
    </Section>
  )
}
