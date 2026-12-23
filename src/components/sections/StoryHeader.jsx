import Link from 'next/link'
import Image from 'next/image'
import { Section, Container } from '@/components/ui/Section.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import { ArrowLeft } from '@/components/ui/Icons.jsx'

export default function StoryHeader({ title, image, alt = '', backLabel = 'Customers', backHref = '/customers', imagePosition }) {
  const position = imagePosition ?? 'object-[50%_58%]'
  return (
    <Section padding="none" className="pt-[72px] md:pt-[96px]">
      {/* the dots and the content start under the fixed header, like the Figma frame */}
      <div className="relative pt-[56px] md:pt-[80px]">
        <Container className="flex flex-col items-start">
          <Reveal as="nav" aria-label="Breadcrumb">
            <Link href={backHref} className="group -my-[8px] inline-flex items-center gap-[12px] py-[8px] font-sans text-[18px] leading-[24px] font-medium text-[#61605e] transition-colors hover:text-purple md:gap-[20px] md:text-[20px]">
              <ArrowLeft className="shrink-0 transition-transform duration-200 group-hover:-translate-x-[3px]" />
              {backLabel}
            </Link>
          </Reveal>
          <Reveal as="h1" delay={0.1} className="mt-[16px] max-w-[941px] font-sans text-[28px] leading-[34px] font-medium text-[#141413] md:mt-[20px] md:text-[40px] md:leading-[50px]">
            {title}
          </Reveal>
          <Reveal delay={0.2} className="relative mt-[24px] aspect-[4/3] w-full overflow-hidden bg-[#141413] md:mt-[28px] md:aspect-[1312/579]">
            <Image src={image} alt={alt} fill preload sizes="(min-width: 1440px) 1312px, 100vw" className={`object-cover ${position}`} />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.24)_0%,rgba(0,0,0,0)_50%)]" aria-hidden="true" />
          </Reveal>
        </Container>
      </div>
    </Section>
  )
}
