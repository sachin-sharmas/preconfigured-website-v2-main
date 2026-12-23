import Image from 'next/image'
import manufacturing from '@/assets/figma-home/industry-manufacturing.jpg'
import automotive from '@/assets/figma-home/industry-automotive.jpg'
import energy from '@/assets/figma-home/industry-energy.jpg'
import consumerGoods from '@/assets/figma-home/industry-consumer-goods.jpg'
import construction from '@/assets/figma-home/industry-construction.jpg'
import Reveal from '@/components/ui/Reveal.jsx'
import { Section, Container } from '@/components/ui/Section.jsx'

// all five photos re-exported from Figma 2909:4732 (2x, each frame already cropped to its card), so no offsets
const INDUSTRIES = [
  { label: 'Industrial & Manufacturing', image: manufacturing, alt: 'CNC machine milling a large steel ring', wide: true, pos: 'object-center' },
  { label: 'Automotive', image: automotive, alt: 'Robots assembling a car body on a production line', tall: true, pos: 'object-center' },
  { label: 'Energy & Utilities', image: energy, alt: 'Refinery towers, storage tanks and pipelines at sunset', pos: 'object-center' },
  { label: 'Consumer Goods', image: consumerGoods, alt: 'Bottles of amber drink moving along a bottling line', pos: 'object-center' },
  { label: 'Construction', image: construction, alt: 'Workers among steel rebar on a construction site seen from above', pos: 'object-center' },
]

export default function Industries() {
  return (
    <Section tone="grey" className="md:py-[88px]">
      <Container className="flex flex-col gap-[28px] md:gap-[40px]">
        <Reveal as="h2" className="font-display text-[28px] leading-[34px] font-medium tracking-[-0.03em] text-black md:text-[40px] md:leading-[45px]">
          Industries we help
        </Reveal>
        <div className="grid grid-cols-1 gap-x-[28px] gap-y-[8px] sm:grid-cols-2 md:gap-y-[28px] lg:grid-cols-3">
          {INDUSTRIES.map((item) => (
            <article key={item.label} className={`group flex w-full cursor-default flex-col select-none ${item.wide ? 'sm:col-span-2' : ''}`}>
              <div className={`relative h-[220px] w-full overflow-hidden bg-white ${item.wide ? 'md:h-[287px]' : item.tall ? 'md:h-[278px] lg:h-[287px]' : 'md:h-[278px]'}`}>
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes={item.wide ? '(min-width: 1024px) 862px, 100vw' : '(min-width: 1024px) 417px, (min-width: 640px) 50vw, 100vw'}
                  className={`object-cover ${item.pos} transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]`}
                />
              </div>
              <h3 className="pt-[14px] pb-[16px] font-display text-[18px] leading-[26px] font-semibold text-[#020a5d] transition-colors duration-300 group-hover:text-purple md:pt-[22px] md:pb-[25px] md:text-[24px] md:leading-[33px]">
                {item.label}
              </h3>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  )
}
