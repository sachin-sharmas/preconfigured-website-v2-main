'use client'

import { Fragment, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import RevenueCards from '@/components/illustrations/RevenueCards.jsx'
import RfqCard from '@/components/illustrations/RfqCard.jsx'
import CustomerServiceFlow from '@/components/illustrations/CustomerServiceFlow.jsx'
import FieldServiceFlow from '@/components/illustrations/FieldServiceFlow.jsx'
import OrderFlow from '@/components/illustrations/OrderFlow.jsx'
import Reveal from '@/components/ui/Reveal.jsx'
import { Section, Container } from '@/components/ui/Section.jsx'
import RoundButton from '@/components/ui/RoundButton.jsx'
import useInView from '@/hooks/useInView.js'

// Sales, Customer Service, Field Service and Revenue Management use the v2 artwork (1682×660, drawn on
// white), so their panel is white; Order Management's panel is white too (per request).
const V2 = { box: 'aspect-[1682/660]', panel: 'bg-white' }
const WORKFLOWS = [
  { id: 'sales', tab: 'Sales', title: 'Sales', Illustration: RfqCard, oneShot: true, ...V2, zoom: 1.5, copy: 'Reimagining how manufacturers sell, from the first quote request to aftermarket growth.' },
  { id: 'customer-service', tab: 'Customer Service', title: 'Customer Service', Illustration: CustomerServiceFlow, ...V2, zoom: 1.5, duration: 8000, copy: 'Rebuilding service around what customers need, from routine requests to complex cases like warranty management.' },
  { id: 'field-service', tab: 'Field Service', title: 'Field Service', Illustration: FieldServiceFlow, ...V2, zoom: 1.7, duration: 8000, copy: "Putting your best technician's knowledge in every truck, from proactive maintenance to the first time fix." },
  { id: 'revenue-management', tab: 'Revenue Management', title: 'Revenue Management', Illustration: RevenueCards, oneShot: true, ...V2, zoom: 1.3, copy: 'Protecting margin across every customer agreement, from volume commitments to early warning signals to pricing and rebates.' },
  { id: 'order-management', tab: 'Order Management', title: 'Order Management', Illustration: OrderFlow, box: 'aspect-[841/330]', panel: 'bg-white', zoom: 1.25, duration: 8000, copy: "Transforming how orders flow, from the customer's inbox to the ERP and back." },
]

const pad = (n) => String(n).padStart(2, '0')

export default function Workflows({ defaultId = 'sales' }) {
  // dev helpers: http://localhost:3000/?seek=3.5 freezes the one-shot panel animations at that
  // second; ?workflow=field-service opens that tab first
  const params = useSearchParams()
  const isDev = process.env.NODE_ENV === 'development'
  const seekParam = isDev ? params.get('seek') : null
  const debugSeek = seekParam == null ? undefined : Number(seekParam)
  const debugTab = isDev ? params.get('workflow') : null
  const [activeId, setActiveId] = useState(WORKFLOWS.some((w) => w.id === debugTab) ? debugTab : defaultId)
  const index = Math.max(0, WORKFLOWS.findIndex((w) => w.id === activeId))
  const active = WORKFLOWS[index]
  const go = (d) => setActiveId(WORKFLOWS[(index + d + WORKFLOWS.length) % WORKFLOWS.length].id)
  const [sectionRef, inView] = useInView()
  // illustrations mount the first time the section is on screen (not on page load) and stay mounted
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (inView) setSeen(true)
  }, [inView])
  const runKey = active.id

  // looping illustrations advance on a timer (only while the section is on screen); the one-shot
  // ones (RfqCard, RevenueCards) advance from their onComplete
  useEffect(() => {
    if (!active.duration || !inView || debugSeek != null) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setActiveId(WORKFLOWS[(index + 1) % WORKFLOWS.length].id), active.duration)
    return () => clearTimeout(timer)
  }, [active, index, inView, debugSeek])

  const controls = (
    <>
      <div className="flex items-center gap-[12px]">
        {/* same look as "Deployed in the real world": the arrow fades at either end of the list (the auto-advance timer still wraps around) */}
        <RoundButton direction="prev" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous area" />
        <RoundButton direction="next" onClick={() => go(1)} disabled={index === WORKFLOWS.length - 1} aria-label="Next area" />
      </div>
      <span className="font-display text-[13px] leading-[20px] font-normal text-[#61605e]">
        {pad(index + 1)} / {pad(WORKFLOWS.length)}
      </span>
    </>
  )

  return (
    <Section ref={sectionRef}>
      <Container className="flex flex-col items-start">
        <Reveal className="flex flex-col">
          <h2 className="font-display text-[28px] leading-[34px] font-medium text-[#141413] md:text-[40px] md:leading-[50px]">Reimagine how your organization works</h2>
          <p className="max-w-[760px] pt-[12px] font-display text-[16px] leading-[22px] font-normal text-[#61605e] md:pt-[24px] md:text-[20px] md:leading-[24px]">
            Put AI in your most critical commercial workflows end to end, across every team and across every system.
          </p>
        </Reveal>

        <Reveal delay={0.1} role="tablist" aria-label="Front office areas" className="mt-[20px] flex max-w-full flex-wrap items-center gap-x-[4px] gap-y-[6px] [scrollbar-width:none] md:mt-[32px] lg:h-[72px] lg:flex-nowrap lg:gap-[4px] lg:overflow-x-auto lg:rounded-full lg:bg-mist lg:px-[16px] [&::-webkit-scrollbar]:hidden">
          {WORKFLOWS.map((w, i) => {
            const isActive = w.id === activeId
            return (
              <Fragment key={w.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`workflow-panel-${w.id}`}
                  onClick={() => setActiveId(w.id)}
                  // phones: every tab is its own pill, mist, and the active one is solid plum;
                  // lg and up: tabs sit in one shared mist bar and the active one is the plum pill (the span)
                  className={`group/tab flex shrink-0 cursor-pointer items-center justify-center rounded-full px-[6px] py-[7px] transition-colors duration-200 min-[600px]:px-[10px] lg:bg-transparent lg:p-0 ${
                    isActive ? 'bg-plum' : 'bg-mist'
                  }`}
                >
                  {/* inner pill sizes: small phones < 390px, mid 390-599px, tablets 600-1023px, then desktop (lg) */}
                  <span
                    className={`flex h-[26px] items-center justify-center rounded-full px-[10px] font-display text-[12px] leading-[20px] whitespace-nowrap transition-colors duration-200 min-[390px]:h-[30px] min-[390px]:px-[10px] min-[390px]:text-[14px] min-[600px]:h-[34px] min-[600px]:px-[18px] min-[600px]:text-[16px] lg:h-[40px] lg:px-[16px] lg:text-[18px] lg:leading-[21px] xl:px-[20px] ${
                      isActive ? 'font-medium text-white lg:bg-plum' : 'font-normal text-[#3d3d3d] group-hover/tab:text-purple lg:group-hover/tab:bg-magenta/10'
                    }`}
                  >
                    {w.tab}
                  </span>
                </button>
                {/* phones: wrap after the 3rd tab so the rows are 3 + 2 (not needed below 360px, where they wrap on their own) */}
                {i === 2 && <span aria-hidden="true" className="hidden h-0 basis-full min-[360px]:block lg:hidden" />}
              </Fragment>
            )
          })}
        </Reveal>

        <Reveal
          variant="fade"
          delay={0.2}
          id={`workflow-panel-${active.id}`}
          role="tabpanel"
          className="flex w-full flex-col gap-6 pt-[8px] md:pt-[16px] lg:h-[400px] lg:flex-row lg:gap-0 lg:pt-[34px]"
        >
          <div className="flex w-full shrink-0 flex-col justify-center lg:h-[366px] lg:w-[34%] lg:max-w-[445px]">
            <div className="flex w-full max-w-[360px] flex-col justify-between md:max-w-[560px] lg:h-[307px] lg:max-w-[360px]">
              <div className="flex flex-col">
                <h3 className="pt-[12px] font-display text-[24px] leading-[32px] font-medium text-[#141413] md:pt-[8px] md:text-[30px] md:leading-[42px] lg:pt-[30px]">{active.title}</h3>
                <p className="pt-[10px] font-display text-[16px] leading-[22px] font-normal text-[#61605e] md:pt-[16px] md:text-[20px] md:leading-[24px]">{active.copy}</p>
              </div>
              {/* desktop controls (inside the text column); on phones they render under the illustration instead */}
              <div className="hidden items-center gap-[32px] pt-[20px] pb-[26px] lg:flex">{controls}</div>
            </div>
          </div>

          {/* below lg the artwork is drawn `zoom` times wider than the panel and cropped to its middle (the empty margins), so its labels stay legible;
              from lg it is enlarged `lgZoom` times (default 1.15) into the panel's empty margins */}
          <div className={`flex aspect-[2/1] w-full min-w-0 items-center justify-center overflow-hidden rounded-[12px] lg:aspect-auto lg:h-[366px] lg:p-[24px] ${active.panel ?? 'bg-mist'}`}>
            {seen && (
              <div key={runKey} style={{ '--zoom': active.zoom ?? 1, '--lg-zoom': active.lgZoom ?? 1.15 }} className={`w-[calc(var(--zoom)*100%)] max-w-none shrink-0 lg:max-h-full lg:w-full lg:max-w-full lg:scale-(--lg-zoom) ${active.box}`}>
                {/* one-shot illustrations (Sales, Revenue Management) play once and open the next tab */}
                {active.oneShot ? <active.Illustration loop={false} seek={debugSeek} onComplete={() => go(1)} /> : <active.Illustration seek={debugSeek} />}
              </div>
            )}
          </div>

          {/* phone-only controls, below the illustration. To revert: delete this block and change the desktop
              controls wrapper above back to "flex items-center gap-[32px] pt-[20px] pb-[8px] md:pb-[26px]" */}
          <div className="flex items-center gap-[32px] lg:hidden">{controls}</div>
        </Reveal>
      </Container>
    </Section>
  )
}
