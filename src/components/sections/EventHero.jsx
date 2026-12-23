import Image from 'next/image'
import { Section, Container } from '@/components/ui/Section.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import Button from '@/components/ui/Button.jsx'
import BackLink from '@/components/ui/BackLink.jsx'
import DetailList from '@/components/ui/DetailList.jsx'

/**
 * EventHero — the top of an event page (Figma Event 9 2909:3917 / Event 10 2909:4284): a white bar under the
 * solid header with "← Events", then the New dark gradient band: title (400 70/74 -0.03em), intro (20/24), a
 * hairline, the detail rows and the outlined "Get in Touch" on the left (647px); on the right a 664×609 card holding
 * either the event photo (`media.kind: 'photo'`) or the event logo on #F9F7FA (`media.kind: 'logo'`).
 */
export default function EventHero({ event, backLabel, backHref, ctaLabel }) {
  const { media } = event
  return (
    <>
      <section className="relative w-full overflow-hidden bg-white pt-[calc(72px+24px)] pb-[24px] md:pt-[calc(96px+40px)] md:pb-[32px] xl:pt-[168px]">
        <CornerDots position="top-right" width={632} height={279} />
        <Container>
          <BackLink href={backHref}>{backLabel}</BackLink>
        </Container>
      </section>

      <Section tone="night">
        <CornerDots position="top-right" width={638} height={535} color="rgba(255,255,255,0.16)" />
        <Container className="flex flex-col gap-[40px] lg:grid lg:grid-cols-[minmax(0,647fr)_minmax(0,664fr)] lg:items-start lg:gap-0">
          <Reveal className="flex flex-col text-white lg:pr-[64px] xl:pr-[109px]">
            <div className="border-b border-[#bfbfbf] pb-[32px] md:pb-[40px]">
              <h1 className="font-sans text-[40px] leading-[44px] font-normal tracking-[-0.03em] md:text-[56px] md:leading-[60px] xl:text-[70px] xl:leading-[74px]">{event.title}</h1>
              <p className="mt-[16px] font-sans text-[16px] leading-[22px] font-normal md:text-[20px] md:leading-[24px]">{event.intro}</p>
            </div>
            <DetailList items={event.details} className="mt-[24px] md:mt-[32px]" />
            <div className="mt-[28px] md:mt-[32px]">
              <Button variant="onDark" href="/get-in-touch">
                {ctaLabel}
              </Button>
            </div>
          </Reveal>

          {/* white behind the logo (its artwork has a white background), off-white behind a loading photo */}
          <Reveal delay={0.2} className={`relative aspect-[664/609] w-full overflow-hidden rounded-[6px] ${media.kind === 'logo' ? 'bg-white' : 'bg-[#f9f7fa]'}`}>
            {media.kind === 'logo' ? (
              <span className="absolute inset-0 flex items-center justify-center p-[32px] md:p-[48px]">
                <Image src={media.image} alt={media.alt} sizes="(min-width: 1024px) 544px, 90vw" className="h-auto max-h-full w-full max-w-[544px] object-contain" />
              </span>
            ) : (
              <Image src={media.image} alt={media.alt} fill preload sizes="(min-width: 1024px) 664px, 100vw" className="object-cover" />
            )}
          </Reveal>
        </Container>
      </Section>
    </>
  )
}
