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

const DOT = '#E2445C'
const CORNER = 10
const CARDS = [
  { id: 'erp', title: 'ERP', rows: [['S/4HANA', sapS4hana], ['ECC', sapEcc], ['ERP', oracleErp, 'wide'], ['Infor', 'infor']] },
  { id: 'crm', title: 'CRM', rows: [['Salesforce', salesforce], ['CX', sapCx], ['Dynamics 365', dynamics365]] },
  { id: 'data', title: 'DATA', rows: [['Snowflake', snowflake], ['Databricks', 'databricks'], ['BW', sapS4hana], ['Data Cloud', salesforce]] },
]

// connectors (Figma): the middle card hangs straight below the disc's bottom dot; the side connectors
// leave the disc's edge a little either side of the dot, curve down to a bar 6px under the dot, run
// out to the card and drop onto it with a rounded corner
function wideGeo() {
  const HUB = { cx: 370, cy: 140, r: 62 }
  const BOX = { y: 277, w: 210, h: 195 }
  const BAR_Y = HUB.cy + HUB.r + 12
  const cards = [31, 265, 499].map((x, i) => ({ ...CARDS[i], x, y: BOX.y, w: BOX.w, h: BOX.h }))
  const link = (card) => {
    const x = card.x + BOX.w / 2
    const x0 = HUB.cx
    if (Math.abs(x - x0) < 1) return `M${x0} ${HUB.cy + HUB.r} V${BOX.y}`
    const d = x > x0 ? 1 : -1
    const sx = x0 + d * 27 // start on the disc edge (≈25° either side of straight down)
    const sy = HUB.cy + 56
    const jx = x0 + d * 58 // where the curve meets the bar
    return `M${sx} ${sy} Q${sx} ${BAR_Y} ${jx} ${BAR_Y} H${x - d * CORNER} Q${x} ${BAR_Y} ${x} ${BAR_Y + CORNER} V${BOX.y}`
  }
  return {
    W: 740, H: 491, HUB, ring: 12, glow: [119, 88], logo: 28, grid: false,
    cards, links: cards.map(link), dots: cards.map((c) => [c.x + BOX.w / 2, BOX.y]),
  }
}

// phones: the cards stack under the hub (two-column rows) so the text stays legible; the first card
// hangs off the hub's bottom dot, the other two are reached by rails down the left and right edges
function compactGeo() {
  const HUB = { cx: 170, cy: 78, r: 50 }
  const X = 18
  const w = 304
  const h = 108
  const cards = CARDS.map((c, i) => ({ ...c, x: X, y: 172 + i * (h + 20), w, h }))
  const rail = (card, d) => {
    const rx = d < 0 ? 7 : 333
    const y = card.y + 22
    const sx = HUB.cx + d * HUB.r
    return `M${sx} ${HUB.cy} H${rx - d * 8} Q${rx} ${HUB.cy} ${rx} ${HUB.cy + 8} V${y - 8} Q${rx} ${y} ${rx + d * -8} ${y} H${d < 0 ? X : X + w}`
  }
  const [a, b, c] = cards
  return {
    W: 340, H: c.y + h + 16, HUB, ring: 10, glow: [86, 66], logo: 22, grid: true,
    cards,
    links: [`M${HUB.cx} ${HUB.cy + HUB.r} V${a.y}`, rail(b, -1), rail(c, 1)],
    dots: [[HUB.cx, a.y], [X, b.y + 22], [X + w, c.y + 22]],
  }
}

const WIDE = wideGeo()
const COMPACT = compactGeo()
const COMPACT_BELOW = 560 // stage width under which the stacked layout takes over

function Mark({ kind }) {
  if (kind === 'infor') {
    return (
      <span className="flex h-[14px] w-[22px] items-center justify-center rounded-[2px] bg-[#d71e25] font-sans text-[7px] leading-none font-bold text-white">infor</span>
    )
  }
  // databricks: three stacked tiles
  return (
    <svg width="18" height="16" viewBox="0 0 18 16" fill="none" aria-hidden="true">
      <path d="M9 0 17 3.6 9 7.2 1 3.6Z" fill="#FF3621" />
      <path d="M1 7.2 9 10.8 17 7.2V9.6L9 13.2 1 9.6Z" fill="#FF3621" opacity="0.85" />
      <path d="M1 11 9 14.6 17 11V12.4L9 16 1 12.4Z" fill="#FF3621" opacity="0.7" />
    </svg>
  )
}

export default function SystemsStack({ className = '', seek }) {
  const wrapRef = useRef(null)
  const rootRef = useRef(null)
  const [fit, setFit] = useState({ scale: 1, compact: false, inset: 0 })
  const g = fit.compact ? COMPACT : WIDE
  const { W, H, HUB } = g

  // scale the fixed 740×491 stage down on narrow screens; phones get the stacked stage instead
  useLayoutEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const measure = () => {
      const w = wrap.clientWidth
      const compact = w < COMPACT_BELOW
      const scale = compact ? Math.min(1.25, w / COMPACT.W) : Math.min(1, w / WIDE.W)
      // centre the capped phone stage in a wider column
      setFit({ compact, scale, inset: compact ? Math.max(0, (w - COMPACT.W * scale) / 2) : 0 })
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
      const rings = gsap.utils.toArray('.sys-ring')
      const glows = gsap.utils.toArray('.sys-glow')
      const masks = gsap.utils.toArray('.sys-link-mask')
      const links = gsap.utils.toArray('.sys-link')
      const dots = gsap.utils.toArray('.sys-dot')
      const cards = gsap.utils.toArray('.sys-card')
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } })

      rings.forEach((ring) => {
        const len = ring.getTotalLength()
        gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len, opacity: 1, rotation: -90, svgOrigin: `${HUB.cx} ${HUB.cy}` })
        tl.to(ring, { strokeDashoffset: 0, duration: 0.9, ease: 'power1.inOut' }, 0)
        tl.to(ring, { rotation: '+=360', duration: 14, ease: 'none', repeat: -1 }, 1.6)
      })
      // the glow discs swell in, then breathe slowly
      glows.forEach((glow, i) => {
        tl.fromTo(glow, { scale: 0.6, opacity: 0, svgOrigin: `${HUB.cx} ${HUB.cy}` }, { scale: 1, opacity: 1, duration: 0.9 }, 0.1 + i * 0.1)
        tl.to(glow, { scale: 1.04, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 1.6 + i * 0.4)
      })

      tl.fromTo('.sys-core', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.8, ease: 'back.out(1.6)' }, 0.3)
      tl.fromTo('.sys-logo', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, 0.8)
      tl.fromTo('.sys-hub-dot', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.3, ease: 'back.out(2)' }, 0.95)

      // the connectors are dashed, so a solid copy in a mask does the drawing and reveals them
      links.forEach((link, i) => {
        const mask = masks[i]
        const len = mask.getTotalLength()
        gsap.set(mask, { strokeDasharray: `${len} ${len}`, strokeDashoffset: len })
        gsap.set(link, { opacity: 1 })
        tl.to(mask, { strokeDashoffset: 0, duration: 0.6, ease: 'power1.inOut' }, 1.0 + i * 0.15)
        tl.fromTo(dots[i], { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.3, ease: 'back.out(2)' }, 1.5 + i * 0.15)
      })

      cards.forEach((card, i) => {
        const at = 1.3 + i * 0.3
        tl.fromTo(card, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, at)
        tl.fromTo(card.querySelectorAll('.sys-row'), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.08 }, at + 0.2)
      })

      if (seek != null) {
        tl.pause(seek)
        return
      }

      // plays once when the panel first comes into view; the rings keep turning afterwards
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
  }, [seek, fit.compact])

  return (
    <div ref={wrapRef} className={`w-full max-w-[740px] ${className}`} style={{ height: H * fit.scale }}>
      <div
        ref={rootRef}
        className="relative overflow-hidden rounded-[6px] bg-[#f9f7fa]"
        style={{ width: W, height: H, transform: `scale(${fit.scale})`, transformOrigin: 'top left', marginLeft: fit.inset || undefined }}
        role="img"
        aria-label="Preconfigured connecting ERP, CRM and data systems"
      >
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" className="absolute inset-0" aria-hidden="true">
          <defs>
            <linearGradient id="sys-ring-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0.1" stopColor="#2C0E37" />
              <stop offset="0.55" stopColor="#690375" />
              <stop offset="1" stopColor="#CB429F" />
            </linearGradient>
            <radialGradient id="sys-glow-grad">
              <stop offset="0.5" stopColor="#CB429F" stopOpacity="0.14" />
              <stop offset="1" stopColor="#CB429F" stopOpacity="0.06" />
            </radialGradient>
            {g.cards.map((card, i) => (
              <mask key={card.id} id={`sys-link-mask-${card.id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
                <path className="sys-link-mask" d={g.links[i]} stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
              </mask>
            ))}
          </defs>
          {g.glow.map((r) => (
            <circle key={r} className="sys-glow" cx={HUB.cx} cy={HUB.cy} r={r} fill="url(#sys-glow-grad)" />
          ))}
          {g.cards.map((card, i) => (
            <path key={card.id} className="sys-link" d={g.links[i]} mask={`url(#sys-link-mask-${card.id})`} stroke="#A03584" strokeOpacity="0.7" strokeWidth="1" strokeLinecap="round" strokeDasharray="3 3" opacity="0" />
          ))}
          <circle className="sys-core" cx={HUB.cx} cy={HUB.cy} r={HUB.r} fill="#fff" />
          <circle className="sys-ring" cx={HUB.cx} cy={HUB.cy} r={HUB.r - g.ring / 2} stroke="url(#sys-ring-grad)" strokeWidth={g.ring} opacity="0" />
          <circle className="sys-hub-dot" cx={HUB.cx} cy={HUB.cy + HUB.r} r="4.5" fill={DOT} />
        </svg>

        <div className="sys-logo absolute flex flex-col items-center justify-center gap-[4px] opacity-0" style={{ left: HUB.cx - 50, top: HUB.cy - 45, width: 100, height: 90 }}>
          <Image src="/Group.svg" alt="" width={g.logo} height={g.logo} aria-hidden="true" style={{ width: g.logo, height: g.logo }} />
          <span className={`text-center font-inter font-semibold text-[#1b1a20] ${g.grid ? 'text-[11px] leading-[13px]' : 'text-[13px] leading-[16px]'}`}>
            Modern and
            <br />
            Connect
          </span>
        </div>

        {g.cards.map((card) => (
          <div key={card.id} className={`sys-card absolute flex flex-col rounded-[10px] border border-[#CB429F]/30 bg-white opacity-0 ${g.grid ? 'p-[12px]' : 'p-[14px]'}`} style={{ left: card.x, top: card.y, width: card.w, height: card.h }}>
            <p className="font-inter text-[14px] leading-[16px] font-normal text-[#E84C20]">{card.title}</p>
            <ul className={g.grid ? 'mt-[8px] grid grid-cols-2 gap-[4px]' : 'mt-[10px] flex flex-col gap-[4px]'}>
              {card.rows.map(([name, icon, wide]) => (
                <li key={name} className={`sys-row flex items-center rounded-[4px] bg-[linear-gradient(90deg,rgba(232,76,32,0.06)_48%,rgba(203,66,159,0.06))] opacity-0 ${g.grid ? 'h-[28px] gap-[6px] px-[8px]' : 'h-[34px] gap-[10px] px-[10px]'}`}>
                  {typeof icon === 'string' ? (
                    <Mark kind={icon} />
                  ) : (
                    <Image src={icon} alt="" width={wide ? 44 : 20} height={wide ? 10 : 18} className={`block object-contain object-left ${wide ? 'h-[10px] w-[44px]' : 'h-[18px] w-[22px]'}`} />
                  )}
                  <span className={`font-inter font-normal text-[#1b1a20] ${g.grid ? 'truncate text-[13px] leading-[16px]' : 'text-[14px] leading-[16px]'}`}>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* the card dots sit on top of the cards (a second SVG layer, after them), so they stay full circles */}
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" className="pointer-events-none absolute inset-0" aria-hidden="true">
          {g.cards.map((card, i) => (
            <circle key={card.id} className="sys-dot" cx={g.dots[i][0]} cy={g.dots[i][1]} r="4.5" fill={DOT} />
          ))}
        </svg>
      </div>
    </div>
  )
}
