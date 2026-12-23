import Button from '@/components/ui/Button.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import DotGrid from '@/components/ui/DotGrid.jsx'

const MASK = 'linear-gradient(to right, transparent 35%, black 70%), linear-gradient(to top, black 0%, transparent 40%)'

// `background` (opt-in) swaps the band gradient, e.g. the "New dark gradient" of the AI Transformation frame
const DEFAULT_BG = 'bg-[linear-gradient(96deg,#2c0e37_30%,#14061a_108%,#000_116%)]'

export default function CtaBanner({ title = 'Discover the art of the possible.', buttonLabel = 'Get in Touch', href = '/get-in-touch', id = 'contact', background = DEFAULT_BG, titleWidth = 'max-w-[1100px]' }) {
  return (
    <section id={id} className={`relative w-full overflow-hidden bg-plum ${background} py-[96px] md:py-[105px]`}>
      <div className="pointer-events-none absolute inset-0" style={{ maskImage: MASK, WebkitMaskImage: MASK }} aria-hidden="true">
        <DotGrid interactive color="rgba(255,255,255,0.22)" className="absolute inset-0 h-full w-full" />
      </div>
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-start px-[20px] md:px-[56px]">
        <Reveal as="h2" className={`${titleWidth} font-sans text-[36px] leading-[42px] font-normal text-white md:text-[52px] md:leading-[60px] lg:text-[70px] lg:leading-[72px]`}>
          {title}
        </Reveal>
        <Reveal delay={0.2} className="mt-[24px] md:mt-[32px]">
          <Button variant="onDark" href={href}>
            {buttonLabel}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
