import SystemsOrbit from '@/components/illustrations/SystemsOrbit.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import { Section, Container } from '@/components/ui/Section.jsx'

const POINTS = [
  { title: 'Built on your existing stack.', copy: 'We reimagine workflows on top of the systems you already run.' },
  { title: 'Secure by design.', copy: 'Your data and knowledge stays in your systems, with your people, under your governance and access controls.' },
]

export default function SystemsMap() {
  return (
    <Section>
      <Container className="flex flex-col items-start gap-[24px] md:gap-[16px]">
        <Reveal as="h2" className="max-w-[1088px] font-sans text-[28px] leading-[34px] font-medium tracking-[-0.03em] text-black md:text-[40px] md:leading-[45px]">
          Intelligence across your systems.
        </Reveal>

        <div className="flex w-full flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-[4.8%]">
          <SystemsOrbit className="lg:w-[58%] lg:shrink-0" />

          {/* stacked below lg: the points run in two columns on tablets */}
          <ul className="grid w-full grid-cols-1 gap-x-[32px] gap-y-[20px] md:grid-cols-2 lg:flex lg:max-w-[488px] lg:min-w-0 lg:flex-1 lg:flex-col lg:gap-[20px]">
            {POINTS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={0.2 + i * 0.2} className="flex flex-col gap-[12px] pb-[20px]">
                <h3 className="font-sans text-[20px] leading-[26px] font-medium tracking-[-0.03em] text-[#222222] md:text-[24px] md:leading-[30px]">{p.title}</h3>
                <p className="font-sans text-[16px] leading-[22px] font-normal text-[#61605e] md:text-[20px] md:leading-[24px]">{p.copy}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  )
}
