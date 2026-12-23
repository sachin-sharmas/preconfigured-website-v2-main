import { Section, Container } from '@/components/ui/Section.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import Button from '@/components/ui/Button.jsx'
import DetailList from '@/components/ui/DetailList.jsx'

/**
 * DinnerBand — the private dinner on the New dark gradient (Figma Event 9 2909:3917): label (500 20/24), title
 * (500 40/45 -0.03em) and an outlined button on the left; date / time / place rows (40px apart) on the right.
 */
export default function DinnerBand({ label, title, cta, details = [], href = '/get-in-touch' }) {
  return (
    <Section tone="night">
      <Container className="flex flex-col gap-[32px] text-white lg:grid lg:grid-cols-[minmax(0,774fr)_minmax(0,538fr)] lg:items-start lg:gap-0">
        <Reveal className="flex flex-col items-start">
          <p className="font-sans text-[16px] leading-[24px] font-medium tracking-[-0.01em] md:text-[20px]">{label}</p>
          <h2 className="mt-[16px] max-w-[608px] font-sans text-[28px] leading-[34px] font-medium tracking-[-0.03em] md:mt-[20px] md:text-[40px] md:leading-[45px]">{title}</h2>
          <Button variant="onDark" href={href} className="mt-[24px] md:mt-[27px]">
            {cta}
          </Button>
        </Reveal>
        <Reveal delay={0.15} className="lg:pt-[30px]">
          <DetailList items={details} gap="gap-[20px] md:gap-[40px]" />
        </Reveal>
      </Container>
    </Section>
  )
}
