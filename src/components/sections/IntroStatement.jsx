import Reveal from '@/components/ui/Reveal.jsx'
import DotGrid from '@/components/ui/DotGrid.jsx'

// same pattern as the purple CTA band: one interactive grid over the whole section, fully visible on the
// right and along the bottom, fading out towards the top-left, and kept out from behind the text (grey dots on this white section)
const MASK = 'linear-gradient(to right, transparent 35%, black 70%), linear-gradient(to top, black 0%, transparent 40%)'

export default function IntroStatement() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-[56px] md:py-[100px]">
      <div className="pointer-events-none absolute inset-0" style={{ maskImage: MASK, WebkitMaskImage: MASK }} aria-hidden="true">
        <DotGrid interactive avoidText holeFeather={160} className="absolute inset-0 h-full w-full" />
      </div>
      <div className="relative mx-auto w-full max-w-[1440px] px-[20px] md:px-[64px]">
        <Reveal
          as="p"
          className="w-full max-w-[1040px] font-display text-[22px] leading-[30px] font-normal tracking-[-0.5px] text-[#666666] md:text-[32px] md:leading-[40px] lg:ml-[120px] lg:text-[40px] lg:leading-[48px] lg:tracking-[-1px]"
        >
          <span className="text-purple">AI now enables physical industries to reimagine their commercial and customer operations.</span>{' '}
          For decades, manufacturers and industrial companies have invested heavily in the factory floor. That work still
          matters. We partner with the boldest manufacturers to transform how sales, customer service, field service,
          revenue, order management and marketing work.
        </Reveal>
      </div>
    </section>
  )
}
