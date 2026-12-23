'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import sapS4hana from '@/assets/figma-home/vendor-sap-s4hana.png'
import sapEcc from '@/assets/figma-home/vendor-sap-ecc.png'
import oracleErp from '@/assets/figma-home/vendor-oracle-erp.png'
import salesforce from '@/assets/figma-home/vendor-salesforce.png'
import sapCx from '@/assets/figma-home/vendor-sap-cx.png'
import dynamics365 from '@/assets/figma-home/vendor-dynamics-365.png'
import snowflake from '@/assets/figma-home/vendor-snowflake.png'
import tableau from '@/assets/figma-home/vendor-tableau.png'
import powerBi from '@/assets/figma-home/vendor-power-bi.png'
import outlook from '@/assets/figma-home/vendor-outlook.png'
import teams from '@/assets/figma-home/vendor-teams.png'
import sharepoint from '@/assets/figma-home/vendor-sharepoint.png'

/**
 * SystemsOrbit — the "We understand your systems" illustration (home SystemsMap).
 * Artwork: Figma v2 frame 2601:7920 (759×602 stage on the white section, no panel): two soft magenta
 * discs (438px and 330px) behind a 226px core — a plum disc with two plum → purple → rose wedges showing
 * as a thick ring around the white centre, the orange mark and "Commercial Brain" (Inter 600 24px/29px
 * #2B2B2B) — and four white cards (215×169, 10px radius, 1px magenta @27% border) with orange (#E84C20)
 * Inter 20px titles and Inter 16px #222 rows.
 * Motion: rebuilt from the reference video "NEW 5/New/5_1.mp4" (1800×1428, 30fps, 5.0s), played once
 * when the stage scrolls into view; it then holds the finished picture. Times are seconds in that video.
 * The thin ring lines that sweep around the core in the clip (and the turning rings of v1) are left
 * out on request. The one thing that keeps moving is the ring's own colour: as the last step, once all
 * four cards have filled (4.3s), the two purple / magenta wedges start travelling clockwise around it
 * (asked for in image-1.png) and keep going, one turn every 8s.
 *
 *  0.00  the centre's hairline outline shows first; the inner disc swells in from 0.05, the outer from 0.30
 *  0.35  the core ring grows in from 55% and darkens (done 0.85), covering the outline
 *  1.30  the orange mark grows in (0.3s); "Commercial Brain" fades in 1.45 → 1.75
 *  2.15  the cards appear as empty white boxes: ERP 2.15, CRM & Marketing 2.20, Collaboration 2.70,
 *        Data & Analytics 2.95
 *  2.40  the cards fill one after another — ERP 2.40, CRM & Marketing 2.75, Collaboration 3.10,
 *        Data & Analytics 3.42: the title fades in, then its three rows (0.2s apart; 0.15s for Collaboration)
 *  4.25  finished; the clip holds to 5.0
 *
 * Geometry from Figma: cards at (47,75) (497,75) (47,364) (497,364), 20px padding; rows 44×24 logo
 * slot (21.27px tall, left-aligned per request) + 15px gap + 16px text, 12px between rows.
 * Props: className, seek (dev only: pause the timeline at this second)
 */

// wide: Figma's 759×602 stage. compact (narrow phones): the core on top and the four cards in a 2×2 grid
// under it, so the stage scales down far less and the card text stays legible
const STAGES = {
  wide: { W: 759, H: 602, CX: 759 / 2, CY: 602 / 2 },
  compact: { W: 470, H: 819, CX: 235, CY: 222, cards: [[10, 461], [245, 461], [10, 650], [245, 650]] },
}
const COMPACT_BELOW = 480 // px of available width
const CORE_R = 113 // outer radius of the plum ring (226px); the white centre is 93.35
const CORE_INNER = 93.35
const SPIN = 8 // seconds for the ring's colour to travel once around
const SPIN_AT = 4.3 // when that starts: just after the last card (Data & Analytics) has filled

// `box` = when the empty card appears, `fill` = when its title starts, `step` = gap between its rows
const CARDS = [
  { id: 'erp', title: 'ERP', x: 47, y: 75, box: 2.15, fill: 2.4, step: 0.2, rows: [['S/4HANA', sapS4hana], ['ECC', sapEcc], ['ERP', oracleErp]] },
  { id: 'crm', title: 'CRM & Marketing', x: 497, y: 75, box: 2.2, fill: 2.75, step: 0.2, rows: [['Salesforce', salesforce], ['CX', sapCx], ['Dynamics 365', dynamics365]] },
  { id: 'data', title: 'Data & Analytics', x: 47, y: 364, box: 2.95, fill: 3.42, step: 0.2, rows: [['Snowflake', snowflake], ['Tableau', tableau], ['Power BI', powerBi]] },
  { id: 'collab', title: 'Collaboration', x: 497, y: 364, box: 2.7, fill: 3.1, step: 0.15, rows: [['Outlook', outlook], ['Teams', teams], ['Sharepoint', sharepoint]] },
]

export default function SystemsOrbit({ className = '', seek }) {
  const wrapRef = useRef(null)
  const rootRef = useRef(null)
  const [scale, setScale] = useState(1)
  const [compact, setCompact] = useState(false)
  const stage = compact ? STAGES.compact : STAGES.wide
  const { W, H, CX, CY } = stage
  const W45 = CORE_R * Math.SQRT1_2 // the wedges span 90° on the left and right
  // (the compact stage is narrower than the column, so it is centred with left/marginLeft below)

  // Scale the fixed stage down on narrow screens (switching to the compact stage below COMPACT_BELOW).
  useLayoutEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const measure = () => {
      const width = wrap.clientWidth
      const isCompact = width < COMPACT_BELOW
      setCompact(isCompact)
      setScale(Math.min(1, width / (isCompact ? STAGES.compact.W : STAGES.wide.W)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const origin = `${CX} ${CY}`
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } })

      // discs: inner first, then the outer one
      // the centre's outline is there from the first frame and goes once the ring has grown over it
      tl.fromTo('.orbit-outline', { opacity: 0 }, { opacity: 1, duration: 0.12, ease: 'none' }, 0)
      tl.to('.orbit-outline', { opacity: 0, duration: 0.2, ease: 'none' }, 0.75)
      tl.fromTo('.orbit-halo-inner', { opacity: 0, scale: 0.78, svgOrigin: origin }, { opacity: 1, scale: 1, duration: 0.85 }, 0.05)
      tl.fromTo('.orbit-halo-outer', { opacity: 0, scale: 0.72, svgOrigin: origin }, { opacity: 1, scale: 1, duration: 0.9 }, 0.3)

      // core ring: starts small and pale, grows to size
      tl.fromTo('.orbit-core', { opacity: 0, scale: 0.55, svgOrigin: origin }, { opacity: 1, scale: 1, duration: 0.5, ease: 'sine.inOut' }, 0.35)

      // mark + name
      tl.fromTo('.orbit-mark', { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'power1.out' }, 1.3)
      tl.fromTo('.orbit-name', { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'none' }, 1.45)

      // cards: the empty box first, then title and rows
      gsap.utils.toArray('.orbit-card').forEach((card, i) => {
        const c = CARDS[i]
        tl.fromTo(card, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'power1.out' }, c.box)
        tl.fromTo(card.querySelector('.orbit-title'), { opacity: 0 }, { opacity: 1, duration: 0.22, ease: 'power1.out' }, c.fill)
        tl.fromTo(card.querySelectorAll('.orbit-row'), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power1.out', stagger: c.step }, c.fill + 0.12)
      })

      // last of all, once the four cards have filled (≈4.2s): the ring's purple / magenta colour starts
      // travelling clockwise around it and keeps going (one turn every SPIN seconds, steady speed)
      tl.fromTo('.orbit-wedges', { rotation: 0, svgOrigin: origin }, { rotation: 360, duration: SPIN, ease: 'none', repeat: -1 }, SPIN_AT)

      if (seek != null) {
        tl.pause(seek)
        return
      }

      // Plays once when the stage first comes into view and never restarts.
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          tl.restart()
          io.disconnect()
        },
        { threshold: 0.35 },
      )
      io.observe(root)
      return () => io.disconnect()
    }, root)

    return () => ctx.revert()
  }, [seek, compact, CX, CY])

  return (
    <div ref={wrapRef} className={`w-full max-w-[759px] ${className}`} style={{ height: H * scale }}>
      <div
        ref={rootRef}
        className="relative"
        style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'top left', ...(compact && { left: '50%', marginLeft: (-W * scale) / 2 }) }}
        role="img"
        aria-label="The Commercial Brain at the centre of ERP, CRM and marketing, data and analytics, and collaboration systems"
      >
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" className="absolute inset-0" aria-hidden="true">
          <defs>
            <linearGradient id="orbit-wedge-l" gradientUnits="userSpaceOnUse" x1={CX - 113} y1={CY + 65} x2={CX - 25} y2={CY - 51.5}>
              <stop stopColor="#2C0E37" />
              <stop offset="0.337" stopColor="#690375" />
              <stop offset="0.963" stopColor="#A03584" />
            </linearGradient>
            <linearGradient id="orbit-wedge-r" gradientUnits="userSpaceOnUse" x1={CX + 113} y1={CY - 65} x2={CX + 25} y2={CY + 51.5}>
              <stop stopColor="#2C0E37" />
              <stop offset="0.337" stopColor="#690375" />
              <stop offset="0.963" stopColor="#A03584" />
            </linearGradient>
          </defs>
          {/* Figma "Group 127": the two soft discs behind everything */}
          <circle className="orbit-halo-outer" cx={CX} cy={CY} r={219} fill="#CB429F" fillOpacity={0.07} opacity={0} />
          <circle className="orbit-halo-inner" cx={CX} cy={CY} r={165} fill="#CB429F" fillOpacity={0.09} opacity={0} />
          <circle className="orbit-outline" cx={CX} cy={CY} r={CORE_R - 0.5} fill="#fff" fillOpacity={0.6} stroke="#CB429F" strokeOpacity={0.4} strokeWidth={1} opacity={0} />
          <g className="orbit-core" opacity={0}>
            <circle cx={CX} cy={CY} r={CORE_R} fill="#2C0E37" />
            {/* the two coloured wedges travel around the ring (their gradients turn with them) */}
            <g className="orbit-wedges">
              <path d={`M${CX - W45} ${CY + W45} A${CORE_R} ${CORE_R} 0 0 1 ${CX - W45} ${CY - W45} L${CX} ${CY} Z`} fill="url(#orbit-wedge-l)" />
              <path d={`M${CX + W45} ${CY - W45} A${CORE_R} ${CORE_R} 0 0 1 ${CX + W45} ${CY + W45} L${CX} ${CY} Z`} fill="url(#orbit-wedge-r)" />
            </g>
            <circle cx={CX} cy={CY} r={CORE_INNER} fill="#fff" />
          </g>
        </svg>

        <div className="absolute flex flex-col items-center justify-center gap-[14px]" style={{ left: CX - 90, top: CY - 65, width: 180, height: 130 }}>
          <Image src="/Group.svg" alt="" width={47} height={47} aria-hidden="true" className="orbit-mark h-[47px] w-[47px] opacity-0" />
          <span className="orbit-name text-center font-inter text-[24px] leading-[29px] font-semibold text-[#2b2b2b] opacity-0">
            Commercial
            <br />
            Brain
          </span>
        </div>

        {CARDS.map((card, i) => (
          <div
            key={card.id}
            className="orbit-card absolute flex w-[215px] flex-col gap-[24px] rounded-[10px] border border-magenta/[0.27] bg-white p-[20px] opacity-0"
            style={{ left: stage.cards ? stage.cards[i][0] : card.x, top: stage.cards ? stage.cards[i][1] : card.y, height: 169 }}
          >
            <p className="orbit-title font-inter text-[20px] leading-[16px] font-normal tracking-[-0.03em] text-orange opacity-0">{card.title}</p>
            <ul className="flex flex-col gap-[12px]">
              {card.rows.map(([name, icon]) => (
                <li key={name} className="orbit-row flex items-center gap-[15px] opacity-0">
                  <Image src={icon} alt="" width={44} height={24} className="block h-[21.27px] w-[44px] object-contain object-left" />
                  <span className="font-inter text-[16px] leading-[16px] font-normal tracking-[-0.03em] text-[#222222]">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
