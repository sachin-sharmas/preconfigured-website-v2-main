import Image from 'next/image'
import endressHauser from '@/assets/figma-home/logo-endress-hauser-grey.png'
import apolloTyres from '@/assets/figma-home/logo-apollo-tyres-grey.png'
import ecm from '@/assets/figma-home/logo-ecm-grey.png'
import kargo from '@/assets/figma-home/logo-kargo-grey.png'
import endressHauserColor from '@/assets/figma-home/logo-endress-hauser-color.png'
import apolloTyresColor from '@/assets/figma-home/logo-apollo-tyres-color.png'
import ecmColor from '@/assets/figma-home/logo-ecm-color.png'
import kargoColor from '@/assets/figma-home/logo-kargo-color.png'
import endressHauserDark from '@/assets/figma-customers/logo-endress-hauser-dark.png'
import apolloTyresDark from '@/assets/figma-customers/logo-apollo-tyres-dark.png'
import ecmDark from '@/assets/figma-customers/logo-ecm-dark.png'
import kargoDark from '@/assets/figma-customers/logo-kargo-dark.png'
import Reveal from '@/components/ui/Reveal.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'

// Figma 2909:4732 exports (4x) of the 140×42 logo slots, already grey (#CBCBCB) and padded inside the slot.
// `hover` = the same slot recoloured in brand colours (E+H blue/white, Kargo white + #FF4800 "A"; Apollo and ECM go white),
// pixel-aligned with the grey export so the cross-fade doesn't shift
const LOGOS = [
  { name: 'Endress+Hauser', src: endressHauser, hover: endressHauserColor },
  { name: 'Apollo Tyres', src: apolloTyres, hover: apolloTyresColor },
  { name: 'ECM', src: ecm, hover: ecmColor },
  { name: 'Kargo', src: kargo, hover: kargoColor },
]

// Customers frame 2909:2513: the same slots exported from the light card (#868686 / #515151 artwork)
const LOGOS_DARK = [
  { name: 'Endress+Hauser', src: endressHauserDark },
  { name: 'Apollo Tyres', src: apolloTyresDark },
  { name: 'ECM', src: ecmDark },
  { name: 'Kargo', src: kargoDark },
]

// variant="light" (Customers): a #F9F7FA rounded card on white with dark logos; the dot patch spills
// 100px into the next section, so this section sits above it (z-[1]) without clipping
function LightLogoStrip({ dots }) {
  return (
    <section className="relative z-[1] w-full bg-white pt-[40px] md:pt-[80px]">
      <div className="relative mx-auto w-full max-w-[1440px] px-[20px] md:px-[64px]">
        <Reveal className="flex w-full flex-col items-start gap-[24px] rounded-[6px] bg-[#f9f7fa] px-[20px] py-[28px] md:px-[24px] lg:min-h-[146px] lg:flex-row lg:items-center lg:justify-between lg:gap-[48px] lg:py-[20px] lg:pr-[70px]">
          <p className="font-sans text-[16px] leading-[22px] font-normal text-[#141413] md:text-[18px] md:leading-[22.5px]">Trusted by leading global manufacturers</p>
          <ul className="grid w-full grid-cols-2 items-center gap-x-[16px] gap-y-[24px] md:grid-cols-4 lg:flex lg:w-auto lg:gap-[42px]">
            {LOGOS_DARK.map((logo, i) => (
              <Reveal as="li" key={logo.name} delay={0.15 + i * 0.15} className="flex h-[42px] w-full items-center justify-center md:w-[140px]">
                <Image src={logo.src} alt={logo.name} style={{ height: 42, width: 'auto' }} className="block max-w-[140px] object-contain" />
              </Reveal>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default function LogoStrip({ dots = true, variant = 'dark' }) {
  if (variant === 'light') return <LightLogoStrip dots={dots} />
  return (
    <section className="relative w-full overflow-hidden bg-[#2c0e37] bg-[linear-gradient(90deg,#2c0e37_26%,#14061a_107%,#000_115%)]">
      {dots && <CornerDots position="bottom-right" width={503} height={146} color="rgba(255,255,255,0.22)" />}
      <div className="relative mx-auto w-full max-w-[1440px] px-[20px] md:px-[56px]">
        <Reveal className="flex w-full flex-col items-start gap-[24px] py-[32px] md:px-[32px] md:pt-[47px] md:pb-[55px] lg:flex-row lg:items-center lg:justify-between lg:gap-[48px]">
          <p className="font-sans text-[16px] leading-[22px] font-normal text-white md:text-[18px]">Trusted by leading global manufacturers</p>
          <ul className="grid w-full grid-cols-2 items-center gap-x-[16px] gap-y-[24px] md:grid-cols-4 lg:flex lg:w-auto lg:gap-[42px] lg:pr-[49px]">
            {LOGOS.map((logo, i) => (
              <Reveal as="li" key={logo.name} delay={0.15 + i * 0.15} className="group flex h-[42px] w-full items-center justify-center md:w-[140px]">
                <span className="relative block">
                  <Image src={logo.src} alt={logo.name} style={{ height: 42, width: 'auto' }} className="block max-w-[140px] object-contain transition-opacity duration-300 group-hover:opacity-0" />
                  <Image src={logo.hover} alt="" aria-hidden="true" style={{ height: 42, width: 'auto' }} className="absolute inset-0 block max-w-[140px] object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </span>
              </Reveal>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
