import Image from 'next/image'
import Link from 'next/link'
import { Section, Container } from '@/components/ui/Section.jsx'
import CornerDots from '@/components/ui/CornerDots.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import BackLink from '@/components/ui/BackLink.jsx'
import { ChevronDown } from '@/components/ui/Icons.jsx'

// Figma 2909:3240 (Blog): body copy Plus Jakarta Sans 400 20/24 #222 in a 980px column, section headings 500 40/50
const BODY = 'font-sans text-[16px] leading-[24px] font-normal text-[#222222] md:text-[20px] md:leading-[24px]'
const H2 = 'font-sans text-[28px] leading-[34px] font-medium text-[#141413] md:text-[40px] md:leading-[50px]'

function Paragraphs({ items = [] }) {
  return items.map((text) => (
    <p key={text.slice(0, 40)} className={BODY}>
      {text}
    </p>
  ))
}

// the data tables: grey 500 header labels over a dark rule, light row rules; scrolls sideways on narrow screens
function DataTable({ columns, rows }) {
  // Figma widths: 667px for the three-column table, 864px for the five-column one
  return (
    <div className={`-mx-[20px] overflow-x-auto px-[20px] py-[8px] md:mx-0 md:px-0 md:py-[20px] ${columns.length > 3 ? 'md:max-w-[864px]' : 'md:max-w-[667px]'}`}>
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} scope="col" className="border-b border-[#222222] pr-[16px] pb-[8px] align-bottom font-sans text-[14px] leading-[24px] font-medium tracking-[-0.01em] text-[#61605e]">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i} className={`border-b border-[#dedede] py-[12px] pr-[16px] align-top font-sans text-[14px] leading-[20px] font-normal md:text-[15px] md:leading-[21px] ${i === 0 ? 'text-[#222222]' : 'text-[#3d3d3d]'}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/**
 * BlogArticle — a blog post page (Figma 2909:3240): "← Blog", the title (500 40/50) and a 1312×579 photo; then the
 * byline row and the article (intro, sections with optional tables), "Frequently asked questions" as an open
 * accordion, the sources and the author line. Copy lives in content/blog.js.
 */
export default function BlogArticle({ post, page }) {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-white pt-[calc(72px+24px)] md:pt-[calc(96px+80px)]">
        <CornerDots position="top-right" width={504} height={279} />
        <Container>
          <Reveal>
            <BackLink href={page.backHref}>{page.backLabel}</BackLink>
            <h1 className={`mt-[12px] max-w-[1035px] md:mt-[20px] ${H2}`}>{post.title}</h1>
          </Reveal>
          <Reveal delay={0.15} className="relative mt-[24px] aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#141413] sm:aspect-[16/9] md:mt-[40px] md:aspect-[1312/579]">
            <Image src={post.image} alt={post.alt} fill preload sizes="(min-width: 1440px) 1312px, 100vw" className="object-cover" />
          </Reveal>
        </Container>
      </section>

      <Section>
        <CornerDots position="top-right" width={612} height={413} />
        <Container>
          <article className="flex max-w-[980px] flex-col gap-[32px] md:gap-[40px]">
            <div className="flex flex-col gap-[4px] font-sans text-[16px] leading-[24px] font-medium tracking-[-0.01em] text-[#61605e] md:flex-row md:gap-[98px] md:text-[20px]">
              <span>{post.author}</span>
              <span>{post.date}</span>
            </div>
            <p className={BODY}>{post.intro}</p>

            {post.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-[12px]">
                <h2 className={H2}>{section.heading}</h2>
                {section.lead && <p className="font-sans text-[16px] leading-[24px] font-light tracking-[-0.03em] text-[#222222] md:text-[20px] md:leading-[30px]">{section.lead}</p>}
                <Paragraphs items={section.paragraphs} />
                {section.table && <DataTable columns={section.table.columns} rows={section.table.rows} />}
                <Paragraphs items={section.after} />
              </section>
            ))}
          </article>
        </Container>
      </Section>

      <Section padding="none" className="pb-[48px] md:pb-[80px]">
        <Container>
          <Reveal as="h2" className={H2}>
            {page.faqTitle}
          </Reveal>
          <div className="mt-[24px] max-w-[980px] md:mt-[40px]">
            {post.faq.map((item) => (
              <details key={item.question} open className="group border-b border-[#bfbfbf]/50 px-[4px] md:px-[12px]">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-[16px] py-[16px] md:py-[20px] [&::-webkit-details-marker]:hidden">
                  <h3 className="font-sans text-[20px] leading-[26px] font-medium tracking-[-0.03em] text-[#222222] md:pl-[12px] md:text-[24px] md:leading-[30px]">{item.question}</h3>
                  <ChevronDown className="mt-[4px] shrink-0 text-[#61605e] -rotate-90 transition-transform duration-200 group-open:rotate-0" />
                </summary>
                <p className={`pb-[20px] md:pl-[12px] ${BODY}`}>{item.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-[40px] flex max-w-[980px] flex-col gap-[12px] md:mt-[80px]">
            <p className={BODY}>{page.sourcesTitle}</p>
            <ul className="flex flex-col gap-[12px]">
              {post.sources.map((source) => (
                <li key={source.label} className={BODY}>
                  <a href={source.href} target="_blank" rel="noopener noreferrer" className="underline decoration-[#222222]/40 underline-offset-[3px] transition-colors hover:text-purple">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className={`mt-[28px] ${BODY}`}>
              {post.bio.text}{' '}
              <Link href={post.bio.href} className="underline decoration-[#222222]/40 underline-offset-[3px] transition-colors hover:text-purple">
                {post.bio.link}
              </Link>
            </p>
          </div>
        </Container>
      </Section>
    </>
  )
}
