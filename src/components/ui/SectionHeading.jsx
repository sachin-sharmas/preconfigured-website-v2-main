import Reveal from './Reveal.jsx'

/**
 * SectionHeading — the section title block from Figma v2: H2 Plus Jakarta Sans 500 40px/50px #141413
 * (28px/34px on phones) with an optional intro paragraph 20px/24px #61605E underneath
 * (16px/22px on phones). The whole block fades up once when it scrolls into view, exactly like the
 * "Deployed in the real world" and "Reimagine how your front office works" headings on the home page.
 *
 * Props:
 *  - title: string or node (use <br className="hidden md:inline" /> for a designed line break)
 *  - intro: optional paragraph
 *  - titleClassName / introClassName: widths etc. (e.g. "max-w-[1120px]")
 *  - introGap: "sm" (12px / 24px, the Workflows spacing) | "md" (20px, the playbook spacing)
 *  - tone: "dark" (default, ink on light) | "light" (white on dark sections)
 *  - as: heading tag (default "h2")
 */
const INTRO_GAP = {
  xs: 'pt-[8px] md:pt-[12px]',
  sm: 'pt-[12px] md:pt-[24px]',
  md: 'pt-[12px] md:pt-[20px]',
}

export default function SectionHeading({ title, intro, as: Tag = 'h2', tone = 'dark', titleClassName = '', introClassName = '', introGap = 'sm', className = '', delay = 0 }) {
  const ink = tone === 'light' ? 'text-white' : 'text-[#141413]'
  const body = tone === 'light' ? 'text-white/80' : 'text-[#61605e]'
  return (
    <Reveal delay={delay} className={`flex flex-col ${className}`}>
      <Tag className={`font-display text-[28px] leading-[34px] font-medium md:text-[40px] md:leading-[50px] ${ink} ${titleClassName}`}>{title}</Tag>
      {intro && (
        <p className={`font-display text-[16px] leading-[22px] font-normal md:text-[20px] md:leading-[24px] ${body} ${INTRO_GAP[introGap] ?? INTRO_GAP.sm} ${introClassName}`}>
          {intro}
        </p>
      )}
    </Reveal>
  )
}
