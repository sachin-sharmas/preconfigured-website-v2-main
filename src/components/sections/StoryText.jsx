import { Section, Container } from '@/components/ui/Section.jsx'
import Reveal from '@/components/ui/Reveal.jsx'

/**
 * StoryText — a heading over a column of paragraphs on white (About "Why we started Preconfigured", Figma 2909:1598):
 * heading Plus Jakarta Sans 500 40/50, paragraphs 400 20/24 #61605E in a 741px column.
 * With `media` the section splits from lg: the illustration (on the same grey card as FeatureCards) on the left, the copy in the right
 * column. The columns match TextImageSplit, so the copy lines up with the founders photo below it; the illustration is 24px
 * narrower than its column, which keeps 64px between the two, and its card is as tall as the copy (top of the heading's capitals to the last line). Below lg the copy comes first and the illustration follows.
 */
export default function StoryText({ title, paragraphs = [], media = null }) {
  const copy = (
    <>
      <Reveal as="h2" className="max-w-[900px] font-sans text-[28px] leading-[34px] font-medium text-[#141413] md:text-[40px] md:leading-[50px]">
        {title}
      </Reveal>
      <Reveal delay={0.1} className="mt-[16px] flex max-w-[741px] flex-col gap-[16px] md:mt-[21px] md:gap-[20px]">
        {paragraphs.map((text) => (
          <p key={text.slice(0, 32)} className="font-sans text-[16px] leading-[24px] font-normal text-[#61605e] md:text-[20px] md:leading-[24px]">
            {text}
          </p>
        ))}
      </Reveal>
    </>
  )

  if (!media) {
    return (
      <Section>
        <Container>{copy}</Container>
      </Section>
    )
  }

  return (
    <Section>
      <Container className="flex flex-col gap-[32px] lg:grid lg:grid-cols-[minmax(0,647fr)_minmax(0,664fr)] lg:gap-[40px]">
        <div className="lg:order-2">{copy}</div>
        <Reveal delay={0.2} className="aspect-[520/360] w-full overflow-hidden rounded-[6px] bg-mist lg:order-1 lg:mt-[11px] lg:mb-[2px] lg:aspect-auto lg:w-[calc(100%-24px)]">
          {media}
        </Reveal>
      </Container>
    </Section>
  )
}
