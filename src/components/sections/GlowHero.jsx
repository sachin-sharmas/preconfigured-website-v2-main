import Image from 'next/image'
import Reveal from '@/components/ui/Reveal.jsx'

// Light inner hero (AI Readiness, Figma 2909:1958): photo under a warm top-to-bottom wash and a white
// sweep from the left, plum title with a gradient second line. Pair with LIGHT_HERO_ROUTES in Header.
// `flat`: the image is Figma's full composite (wash, white fade and bottom gradient baked in), so nothing is drawn over it. On screens wider
// than 1444px it keeps its Figma size on the right, and `edge` (its left-most column) continues it to the left.
// `mobileImage` (optional): a ready-made phone banner (390×750, white top, gradient-tinted photo below). Below md it
// fills the banner, which has the picture's own proportions (750/390 = 192.31vw tall), so nothing is enlarged or cropped at the sides.
// The phone text (Figma 3603:1026) is 36/40, 109px from the top and 26px from the left; below 379px it shrinks a little so its line breaks hold.
export default function GlowHero({ title, accent, description, image, edge, alt = '', flat = false, mobileImage, mobileTitle, mobileAccent }) {
  return (
    <section className={`relative w-full overflow-hidden bg-white ${mobileImage ? 'max-md:h-[192.31vw] max-md:max-h-[924px] max-md:landscape:max-h-[600px]' : ''}`}>
      {mobileImage && (
        // phones: the whole banner at its Figma proportions; past the height caps (wide or sideways phones) it loses the bottom of the photo
        <div className="absolute inset-0 z-0 md:hidden">
          <Image src={mobileImage} alt={alt} fill sizes="100vw" className="object-cover object-top" />
        </div>
      )}
      <div className={`absolute inset-0 z-0 ${mobileImage ? 'max-md:hidden' : ''}`}>
        {edge && <div aria-hidden="true" className="absolute inset-0 bg-[length:100%_100%]" style={{ backgroundImage: `url(${edge.src})` }} />}
        {image && (
          <div className={`absolute inset-y-0 right-0 w-full ${flat ? 'max-w-[1444px]' : ''}`}>
            <Image src={image} alt={alt} fill preload sizes={flat ? '1444px' : '100vw'} className="object-cover object-[70%_center] md:object-left xl:object-bottom" />
          </div>
        )}
        {!flat && (<>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-[84px] h-[calc(100%+117px)] opacity-90"
          style={{ backgroundImage: 'linear-gradient(180deg, #FF7D29 1%, #F0406B 30%, rgba(158,31,122,0.98) 50%, rgba(82,31,117,0.24) 77%, rgba(51,26,84,0) 100%)' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 max-md:bg-white/60"
          style={{ backgroundImage: 'linear-gradient(79deg, #fff 1%, #fff 20%, rgba(255,255,255,0.75) 43%, rgba(255,255,255,0.1) 67%, rgba(255,255,255,0) 100%)' }}
        />
        </>)}
      </div>

      <div className={`relative z-[1] mx-auto flex min-h-[560px] w-full max-w-[1440px] flex-col justify-end px-[20px] pt-[120px] pb-[48px] md:h-[780px] md:px-[64px] md:pb-[126px] ${mobileImage ? 'max-md:min-h-0 max-md:justify-start max-md:pt-[109px] max-md:pr-[12px] max-md:pl-[26px]' : ''}`}>
        <Reveal as="h1" delay={0.1} className={`font-display text-[min(36px,9.5vw)] leading-[1.1111] font-bold tracking-[-0.03em] md:tracking-normal md:text-[52px] md:leading-[58px] lg:text-[70px] lg:leading-[76px]`}>
          {/* \n in the title breaks the line on every screen, in the accent on phones only */}
          <span className={`block whitespace-pre-line text-plum ${mobileTitle ? 'max-md:hidden' : ''}`}>{title}</span>
          {accent && ' '}
          {/* the gradient runs across the Figma text box (798px at 64px type, so 873px at 70px; 329px on phones), so the line ends on rose, not orange; the padding gives the descenders room */}
          {accent && <span className={`-mb-[0.2em] block w-full max-w-[798px] lg:max-w-[873px] pb-[0.2em] text-brand-gradient max-md:max-w-[329px] max-md:whitespace-pre-line ${mobileTitle ? 'max-md:hidden' : ''}`}>{accent}</span>}
          {/* phones, when the copy breaks differently: the accent runs on from the title's last line, its gradient starting afresh on each line */}
          {mobileTitle && (
            <span className="block whitespace-pre-line text-plum md:hidden">
              {mobileTitle}{' '}
              <span className="box-decoration-clone bg-[length:329px_100%] pb-[0.2em] text-brand-gradient">{mobileAccent}</span>
            </span>
          )}
        </Reveal>
        {description && (
          <Reveal delay={0.3}>
            <p className={`max-w-[474px] lg:max-w-[567px] pt-[20px] font-display text-[17px] leading-[24px] font-normal text-plum md:pt-[21px] md:text-[20px] md:leading-[30px] lg:text-[24px] ${mobileImage ? 'max-md:max-w-[322px] max-md:pt-[12px]' : ''}`}>{description}</p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
