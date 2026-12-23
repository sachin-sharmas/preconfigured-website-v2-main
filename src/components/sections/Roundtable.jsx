import { Section, Container } from '@/components/ui/Section.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import Button from '@/components/ui/Button.jsx'
import DetailList from '@/components/ui/DetailList.jsx'

/**
 * Roundtable — the session on the event pages (Figma Event 9 2909:3917 / Event 10 2909:4284): on the left a #F9F7FA
 * card (label, title 500 40/45, hairline, detail rows, plum "Add to your agenda" that downloads a calendar file);
 * on the right the description (400 20/24 #222) with the three questions as a bulleted list.
 */
export default function Roundtable({ label, agendaLabel, agendaHref, agendaFile, roundtable }) {
  return (
    <Section padding="none" className="pt-[56px] md:pt-[80px]">
      <Container className="flex flex-col gap-[32px] lg:grid lg:grid-cols-[minmax(0,712fr)_minmax(0,534fr)] lg:items-start lg:gap-[63px]">
        <Reveal className="flex flex-col rounded-[6px] bg-[#f9f7fa] p-[20px] md:p-[32px]">
          <div className="border-b border-[#bfbfbf] pb-[28px] md:pb-[40px]">
            <p className="font-sans text-[16px] leading-[24px] font-medium tracking-[-0.01em] text-[#61605e] md:text-[20px]">{label}</p>
            <h2 className="mt-[16px] font-sans text-[26px] leading-[32px] font-medium tracking-[-0.03em] text-black md:mt-[20px] md:text-[40px] md:leading-[45px]">{roundtable.title}</h2>
          </div>
          <DetailList items={roundtable.details} className="mt-[28px] max-w-[538px] text-black md:mt-[40px]" />
          <div className="mt-[28px] md:mt-[40px]">
            <Button variant="inverse" href={agendaHref} download={agendaFile}>
              {agendaLabel}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="flex flex-col gap-[12px] font-sans text-[16px] leading-[22px] font-normal text-[#222222] md:text-[20px] md:leading-[24px]">
          {roundtable.intro.map((text) => (
            <p key={text.slice(0, 32)}>{text}</p>
          ))}
          <p className="mt-[24px] md:mt-[36px]">{roundtable.questionsLead}</p>
          <ul className="flex list-disc flex-col gap-[20px] pl-[24px] md:gap-[24px]">
            {roundtable.questions.map((q) => (
              <li key={q.slice(0, 32)}>{q}</li>
            ))}
          </ul>
          <p className="mt-[8px]">{roundtable.outro}</p>
        </Reveal>
      </Container>
    </Section>
  )
}
