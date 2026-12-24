import Image from 'next/image'
import Reveal from '@/components/ui/Reveal.jsx'

// Figma layers: the photo (desaturated) sits 1883×829 at (-16, -167) of the 1440×634 Figma hero (the site banner is 780px, 146px taller at the top, so the header bar clears the picture), under a
// black top/bottom shade, the orange → magenta wash and the white fade from the left.
// `layers` / `contentClassName` / `titleClassName` / `titleWidth` / `heightClassName` are opt-in overrides for
// pages that reuse the pattern with their own geometry (e.g. Customers, AI Transformation); leaving them out
// keeps the Platform look. `layers.tint` (optional) is a blend layer laid over the photo only.
// `mobileImage` (optional): a ready-made phone banner (390×750, white top, gradient-tinted photo below). Below md it
// fills the banner, which has the picture's own proportions (750/390 = 192.31vw tall), so nothing is enlarged or cropped at the sides.
// The phone text (Figma 3603:1026) is 36/40, 109px from the top, 26px from the left (`mobileGutter`; 20px, under the logo, on AI Transformation).
// Its line breaks are the \n in title / accent (plain spaces from md up); below 379px the type shrinks a little so they still hold.
// `mobileAccentClassName`: the width the accent gradient runs across. `mobileTitle` / `mobileAccent`: phone copy that differs from the desktop copy.
const PLATFORM_LAYERS = {
  photoBox: 'top-[-26.3%] left-[-1.1%] h-[130.8%] w-[130.8%]',
  photo: 'object-cover object-center brightness-[1.08] grayscale',
  photoSizes: '131vw',
  shade: 'inset-x-0 top-[-3.3%] h-[108.5%] bg-[linear-gradient(180deg,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0)_16%,rgba(0,0,0,0)_48%,rgba(0,0,0,0.95)_100%)]',
  wash: 'inset-x-0 top-[-13%] h-[117.7%] opacity-90 bg-[linear-gradient(180deg,#ff7d29_1%,#f0406b_30%,rgba(158,31,122,0.98)_50%,rgba(82,31,122,0.24)_77%,rgba(51,26,84,0)_100%)]',
  fade: 'inset-0 bg-[linear-gradient(80deg,#fff_13.5%,rgba(255,255,255,0.75)_41%,rgba(255,255,255,0.1)_64%,rgba(255,255,255,0)_102%)]',
}
// For banners exported from Figma as one finished picture (photo, colour wash, white fade and bottom gradient baked in): nothing is
// drawn over it. Up to 1444px wide the picture fills the banner; on wider screens it keeps its Figma size on the right, so its
// position and bottom gradient stay as designed, and `edge` (its left-most column) continues it to the left.
export const COMPOSITE_LAYERS = {
  photoBox: 'inset-y-0 right-0 w-full max-w-[1444px]',
  photo: 'object-cover object-left xl:object-bottom',
  photoSizes: '1444px',
  shade: 'hidden',
  wash: 'hidden',
  fade: 'hidden',
}
// banner text (Figma 3603:1026): the title's last line ends 217px above the bottom of the 780px banner, on the 64px gutter.
// `titleWidth` is each banner's Figma text box (lg: the same box for 70px type, Figma's is 64px): the accent gradient runs across it, so it sets how far towards orange the line gets.
const PLATFORM_CONTENT = 'px-[20px] pb-[48px] md:px-[64px] md:pb-[217px]'
const PLATFORM_TITLE = 'text-[40px] leading-[44px] md:text-[56px] md:leading-[62px] lg:text-[70px] lg:leading-[76px]'

export default function PlatformHero({ title, accent, image, edge, alt = '', layers, contentClassName = PLATFORM_CONTENT, titleClassName = PLATFORM_TITLE, titleWidth = 'max-w-[713px] lg:max-w-[780px]', heightClassName = 'h-[480px] md:h-[780px]', mobileImage, mobileTitle, mobileAccent, mobileGutter = 'max-md:pl-[26px]', mobileAccentClassName = 'max-md:max-w-[329px]' }) {
  const l = { ...PLATFORM_LAYERS, ...layers }
  return (
    <section className={`relative w-full overflow-hidden bg-white ${heightClassName} ${mobileImage ? 'max-md:h-[192.31vw] max-md:max-h-[924px] max-md:landscape:max-h-[600px]' : ''}`}>
      {mobileImage && (
        // phones: the whole banner at its Figma proportions; past the height caps (wide or sideways phones) it loses the bottom of the photo
        <div className="absolute inset-0 z-0 md:hidden" aria-hidden={alt ? undefined : 'true'}>
          <Image src={mobileImage} alt={alt} fill sizes="100vw" className="object-cover object-top" />
        </div>
      )}
      <div className={`absolute inset-0 z-0 ${mobileImage ? 'max-md:hidden' : ''}`} aria-hidden={alt ? undefined : 'true'}>
        {edge && <div className="absolute inset-0 bg-[length:100%_100%]" style={{ backgroundImage: `url(${edge.src})` }} />}
        <div className={`absolute ${l.photoBox}`}>
          <Image src={image} alt={alt} fill preload sizes={l.photoSizes} className={l.photo} />
        </div>
        {l.tint && <div className={`absolute ${l.tint}`} />}
        <div className={`absolute ${l.shade}`} />
        <div className={`absolute ${l.wash}`} />
        <div className={`absolute ${l.fade}`} />
      </div>

      <div className={`relative z-[1] mx-auto flex h-full w-full max-w-[1440px] flex-col justify-end ${contentClassName} ${mobileImage ? `max-md:justify-start max-md:pt-[109px] max-md:pr-[12px] ${mobileGutter}` : ''}`}>
        <Reveal as="h1" delay={0.1} className={`${titleWidth} font-display font-bold tracking-[-0.03em] md:tracking-normal ${titleClassName} ${mobileImage ? 'max-md:max-w-none max-md:text-[min(36px,9.5vw)] max-md:leading-[1.1111]' : ''}`}>
          <span className={`block text-plum max-md:whitespace-pre-line ${mobileTitle ? 'max-md:hidden' : ''}`}>{title}</span>
          {mobileTitle && <span className="block whitespace-pre-line text-plum md:hidden">{mobileTitle}</span>}
          {/* the padding gives the clipped gradient room for the descenders; the negative margin keeps the layout */}
          {accent && <span className={`-mb-[0.2em] block pb-[0.2em] text-brand-gradient max-md:whitespace-pre-line ${mobileAccentClassName} ${mobileAccent ? 'max-md:hidden' : ''}`}>{accent}</span>}
          {mobileAccent && <span className={`-mb-[0.2em] block pb-[0.2em] whitespace-pre-line text-brand-gradient md:hidden ${mobileAccentClassName}`}>{mobileAccent}</span>}
        </Reveal>
      </div>
    </section>
  )
}
