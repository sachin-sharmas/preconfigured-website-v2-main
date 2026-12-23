import Image from 'next/image'
import Button from '@/components/ui/Button.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import HeroVideo from '@/components/illustrations/HeroVideo.jsx'
import heroPoster from '@/assets/figma-home/hero-banner-20261223-v3-poster.jpg' // first frame of the banner video

export default function Hero({
  size = 'full',
  title = 'AI Transformation for',
  accent = 'Manufacturers and Industrials',
  description = 'Preconfigured enables forward thinking manufacturing, energy and industrial companies reimagine their commercial operations.',
  cta = true,
  media,
  image,
  alt = '',
}) {
  if (size === 'inner') {
    const hasColumn = Boolean(description) || cta
    return (
      <section className="relative h-[520px] w-full overflow-hidden bg-plum md:h-[634px]">
        <div className="absolute inset-0 z-0">
          {media ?? (image ? <Image src={image} alt={alt} fill preload sizes="100vw" className="object-cover object-center" /> : null)}
        </div>

        {/* top shade for the header, soft bottom shade for the copy */}
        <div className="absolute inset-x-0 top-0 z-[1] h-[104px] bg-[linear-gradient(180deg,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0)_65.87%)]" />
        <div className="absolute inset-x-0 bottom-0 z-[1] h-[52%] bg-[linear-gradient(to_top,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.85)_20%,rgba(0,0,0,0.6)_50%,rgba(0,0,0,0.32)_78%,rgba(0,0,0,0)_100%)]" />

        <div className="absolute inset-x-0 bottom-0 z-[2] mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[28px] px-[20px] pb-[40px] md:px-[64px] md:pb-[80px] lg:flex-row lg:items-end lg:justify-between lg:gap-[40px]">
          <Reveal as="h1" delay={0.1} className="max-w-[888px] font-sans text-[40px] leading-[44px] font-normal tracking-[-0.03em] text-white md:text-[56px] md:leading-[58px] lg:text-[70px] lg:leading-[70px]">
            {title}
          </Reveal>

          {hasColumn && (
            <Reveal delay={0.3} className="flex w-full max-w-[441px] flex-col items-start pb-[8px] lg:shrink-0">
              {description && (
                <p className="font-sans text-[17px] leading-[24px] font-normal tracking-[-0.03em] text-white opacity-90 md:text-[24px] md:leading-[30px]">{description}</p>
              )}
              {cta && <Button size="sm" variant="onDarkPlain" className={description ? 'mt-[20px] md:mt-[32px]' : ''} />}
            </Reveal>
          )}
        </div>
      </section>
    )
  }

  // desktop headline split (see the h1 below)
  const lead = accent && title.endsWith(' for') ? title.slice(0, -4) : null
  const [first, ...rest] = accent ? accent.split(' and ') : []

  return (
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-white md:min-h-[720px]">
      {/* phones (Figma "Home" 390×844): one screen tall; the headline sits on white at the top and the video fills the
          rest (from 24% down), right-anchored, under a white fade (no added colour: the clip's own gradient shows).
          From md the media fills the whole banner, anchored to the top right (wide screens lose the bottom, never the top), behind the copy. */}
      <div className="absolute inset-x-0 top-[24%] bottom-0 z-0 md:top-0" aria-hidden={image ? undefined : 'true'}>
        {media ?? (
          <>
            <Image src={image ?? heroPoster} alt={alt} fill preload sizes="100vw" className="object-cover object-right-top" />
            {/* the banner video plays over the photo (the photo shows until it starts, or if it can't) */}
            {!image && <HeroVideo className="object-right-top" />}
          </>
        )}
        {/* phones: only a white fade into the top of the video; below it the clip shows its own colours */}
        <div className="absolute inset-x-0 -top-[2px] h-[30%] bg-[linear-gradient(180deg,#fff_4px,rgba(255,255,255,0)_100%)] md:hidden" />
      </div>
      {/* tablets / small laptops: the copy still reaches the photo, so fade it out behind the text only */}
      <div className="absolute inset-0 z-[1] hidden bg-[linear-gradient(90deg,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0.75)_55%,rgba(255,255,255,0)_90%)] md:block xl:hidden" />

      <div className="relative z-[2] mx-auto flex h-full w-full max-w-[1440px] flex-col items-start justify-start px-[20px] pt-[104px] md:justify-center md:px-[64px] md:pt-[96px]">
        <Reveal as="h1" delay={0.1} className="font-display text-[min(36px,9.5vw)] leading-[1.1111] font-bold md:text-[54px] md:leading-[56px] lg:text-[70px] lg:leading-[69px]">
          {/* phones and desktop (lg+): three lines, "AI Transformation" / "for Manufacturers" / "and Industrials" — a trailing
              " for" moves down into the gradient line and the accent breaks before "and"; tablets keep two lines.
              Below 379px the type shrinks a little so "for Manufacturers" stays on one line */}
          <span className="block text-plum">
            {lead ?? title}
            {lead && <span className="hidden md:max-lg:inline"> for</span>}
          </span>
          {/* the padding gives the clipped gradient room for the descenders; the negative margin keeps the layout */}
          {accent && (
            <span className="-mb-[0.2em] block w-fit pb-[0.2em] text-brand-gradient">
              {lead && <span className="md:max-lg:hidden">for </span>}
              {first}
              {rest.length > 0 && (
                <>
                  <br className="md:max-lg:hidden" />
                  <span className="hidden md:max-lg:inline"> </span>and {rest.join(' and ')}
                </>
              )}
            </span>
          )}
        </Reveal>

        <Reveal delay={0.3} className="flex w-full max-w-[545px] flex-col items-start">
          {description && <p className="pt-[20px] font-sans text-[17px] leading-[24px] font-semibold text-[#60496a] md:pt-[28px] md:font-normal md:text-[24px] md:leading-[30px]">{description}</p>}
          {cta && <Button variant="hero" className="mt-[20px] md:mt-[28px]" />}
        </Reveal>
      </div>
    </section>
  )
}
