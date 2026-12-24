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
  { label: 'Automotive', image: automotive, alt: 'Robots assembling a car body on a production line', pos: 'object-center' },
  { label: 'Energy & Utilities', image: energy, alt: 'Refinery towers, storage tanks and pipelines at sunset', pos: 'object-center' },
  { label: 'Consumer Goods', image: consumerGoods, alt: 'Bottles of amber drink moving along a bottling line', pos: 'object-center' },
  { label: 'Construction', image: construction, alt: 'Workers among steel rebar on a construction site seen from above', pos: 'object-center' },
]

// plum (#2C0E37) wash behind the names, from the Figma layers over each photo: straight on the wide card, tilted on the small ones
const WASH = {
  wide: 'bg-[linear-gradient(180deg,rgba(44,14,55,0)_11%,rgba(44,14,55,0.25)_39%,rgba(44,14,55,0.36)_58.3%,rgba(44,14,55,0.46)_65.7%,rgba(44,14,55,1)_129%)]',
  small: 'bg-[linear-gradient(170deg,rgba(44,14,55,0)_21.2%,rgba(44,14,55,0.25)_44.3%,rgba(44,14,55,0.36)_60%,rgba(44,14,55,0.46)_66.1%,rgba(44,14,55,1)_118%)]',
}

/** Industries we help (Figma 3316:1145): the industry names sit on the photos. The photos are shorter than in Figma (287 / 278px) on request. */
export default function Industries() {
  return (
    <Section tone="grey" className="md:pt-[88px] md:pb-[99px]">
      <Container className="flex flex-col gap-[28px] md:gap-[40px]">
        <Reveal as="h2" className="font-display text-[28px] leading-[34px] font-medium tracking-[-0.03em] text-black md:text-[40px] md:leading-[45px]">
          Industries we help
        </Reveal>
        <div className="grid grid-cols-1 gap-x-[28px] gap-y-[16px] sm:grid-cols-2 sm:gap-y-[28px] lg:grid-cols-3">
          {INDUSTRIES.map((item) => (
            <article key={item.label} className={`group flex w-full cursor-default flex-col select-none ${item.wide ? 'sm:col-span-2' : ''}`}>
              <div className="relative h-[180px] w-full overflow-hidden bg-white md:h-[230px]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes={item.wide ? '(min-width: 1024px) 862px, 100vw' : '(min-width: 1024px) 417px, (min-width: 640px) 50vw, 100vw'}
                  className={`object-cover ${item.pos} transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]`}
                />
                <div className={`absolute inset-0 ${item.wide ? WASH.wide : WASH.small}`} />
                <h3 className="absolute inset-x-[20px] bottom-[20px] font-display text-[20px] leading-[28px] font-semibold text-white md:bottom-[28px] md:text-[24px] md:leading-[33px]">
                  {item.label}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  )
}
