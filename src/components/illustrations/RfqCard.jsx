'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * RfqCard — Workflows panel illustration for the Sales tab.
 * Artwork: the v2 design "Sales.png" (1682×660, drawn straight on white; coordinates are that image's
 * own pixels): a soft pink disc with a dashed ring behind the white "RFQ" card on the left, a peach disc
 * with a dashed ring behind the "Price quote" card on the right (both 316×383, 20px radius, 1px #F5D9EC
 * border, magenta titles, #EEEEEE skeleton rows), a purple → arrow and an orange ← arrow between them,
 * a gradient clipboard icon on the RFQ and a gradient price tag under the quote's dashed total rule.
 *
 *  0.00  the two discs swell in, their dashed rings fade in and keep turning slowly
 *  0.40  the RFQ card rises in; title 0.75; its four rows grow left → right 0.12s apart from 0.95;
 *        the clipboard pops at 1.55
 *  2.05  the → arrow slides across
 *  2.35  the Price quote card rises in; title 2.7; its rows grow 0.15s apart from 2.9, each price pill
 *        flashing as it lands
 *  3.85  the dashed total rule draws, the price tag swings in (4.15)
 *  4.55  the ← arrow slides back (the quote goes back to the customer); holds
 *  7.30  everything fades out; 7.8 end (loops, or calls onComplete)
 *
 * With reduced motion the finished picture is shown without movement.
 * Props: className, loop (default true), seek (dev only: pause at this second), onComplete
 */

const W = 1682
const H = 660
const MAGENTA = '#CB429F'
const PURPLE = '#690375'
const ORANGE = '#E84C20'
const SKELETON = '#EEEEEE'
const BORDER = '#F5D9EC'
const FONT = 'var(--font-sans)'

const RFQ = { x: 481, y: 138, w: 316, h: 383 }
const QUOTE = { x: 887, y: 138, w: 316, h: 383 }
const RFQ_ROWS = [
  { y: 260, w: 130 },
  { y: 318, w: 162 },
  { y: 375, w: 65 },
  { y: 433, w: 130 },
]
const QUOTE_ROWS = [
  { y: 252, w: 130 },
  { y: 301, w: 162 },
  { y: 351, w: 130 },
  { y: 401, w: 65 },
]
const DISCS = [
  { id: 'l', cx: 437, cy: 362, r: 246, ring: 184, from: '#F8E4F0', to: '#FFFFFF' },
  { id: 'r', cx: 1258, cy: 203, r: 172, ring: 140, from: '#FFFFFF', to: '#FEEFEC' },
]
const HOLD_AT = 5.0 // the finished picture (reduced motion)
const FADE_AT = 7.3

export default function RfqCard({ className = '', loop = true, seek, onComplete }) {
  const rootRef = useRef(null)
  const uid = useId().replace(/:/g, '')
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const scene = q('[data-scene]')
      const discs = q('[data-disc]')
      const rings = q('[data-ring]')
      const cards = q('[data-card]')
      const titles = q('[data-title]')
      const rfqRows = q('[data-rfq-row]')
      const quoteRows = q('[data-quote-row]')
      const clipboard = q('[data-clipboard]')[0]
      const rule = q('[data-rule-clip]')[0]
      const tag = q('[data-tag]')[0]
      const toQuote = q('[data-arrow="to"]')[0]
      const back = q('[data-arrow="back"]')[0]

      // the dashed rings turn the whole time (independent of the main timeline)
      const spins = rings.map((r, i) =>
        gsap.to(r, { rotation: i ? -360 : 360, svgOrigin: `${DISCS[i].cx} ${DISCS[i].cy}`, duration: 60, ease: 'none', repeat: -1 }),
      )

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        discs.forEach((d, i) => gsap.set(d, { opacity: 0, scale: 0.82, svgOrigin: `${DISCS[i].cx} ${DISCS[i].cy}` }))
        gsap.set(rings, { opacity: 0 })
        gsap.set(cards, { opacity: 0, y: 26 })
        gsap.set(titles, { opacity: 0 })
        ;[...rfqRows, ...quoteRows].forEach((row) => {
          const dot = row.querySelector('[data-dot]')
          const bar = row.querySelector('[data-bar]')
          const pill = row.querySelector('[data-pill]')
          gsap.set(dot, { scale: 0, svgOrigin: `${dot.getAttribute('cx')} ${dot.getAttribute('cy')}` })
          gsap.set(bar, { scaleX: 0, svgOrigin: `${bar.getAttribute('x')} ${bar.getAttribute('y')}` })
          if (pill) gsap.set(pill, { scaleX: 0, fill: SKELETON, svgOrigin: `${Number(pill.getAttribute('x')) + 47} ${pill.getAttribute('y')}` })
        })
        gsap.set(clipboard, { scale: 0, rotation: -12, svgOrigin: '747.5 475' })
        gsap.set(rule, { attr: { width: 0 } })
        gsap.set(tag, { scale: 0, rotation: -35, svgOrigin: '1152 478' })
        gsap.set(toQuote, { opacity: 0, x: -18 })
        gsap.set(back, { opacity: 0, x: 18 })
      }
      reset()

      // lazy: false → every tween writes to the DOM on the tick it starts, so seeking is exact
      const tl = gsap.timeline({
        repeat: loop ? -1 : 0,
        repeatDelay: 0.2,
        onRepeat: reset,
        onComplete: () => onCompleteRef.current?.(), // fires after the fade-out when loop is false
        defaults: { lazy: false },
      })

      // 1. backdrop
      discs.forEach((d, i) => tl.to(d, { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, i * 0.15))
      tl.to(rings, { opacity: 1, duration: 0.6, ease: 'power1.out', stagger: 0.15 }, 0.3)

      // 2. RFQ card
      tl.to(cards[0], { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.4)
      tl.to(titles[0], { opacity: 1, duration: 0.3 }, 0.75)
      rfqRows.forEach((row, i) => {
        const t = 0.95 + i * 0.12
        tl.to(row.querySelector('[data-dot]'), { scale: 1, duration: 0.2, ease: 'back.out(2.5)' }, t)
        tl.to(row.querySelector('[data-bar]'), { scaleX: 1, duration: 0.35, ease: 'power2.out' }, t + 0.06)
      })
      tl.to(clipboard, { scale: 1, rotation: 0, duration: 0.4, ease: 'back.out(2.2)' }, 1.55)

      // 3. the request goes across
      tl.to(toQuote, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' }, 2.05)

      // 4. Price quote card: rows land with their prices
      tl.to(cards[1], { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 2.35)
      tl.to(titles[1], { opacity: 1, duration: 0.3 }, 2.7)
      quoteRows.forEach((row, i) => {
        const t = 2.9 + i * 0.15
        const pill = row.querySelector('[data-pill]')
        tl.to(row.querySelector('[data-dot]'), { scale: 1, duration: 0.2, ease: 'back.out(2.5)' }, t)
        tl.to(row.querySelector('[data-bar]'), { scaleX: 1, duration: 0.35, ease: 'power2.out' }, t + 0.06)
        tl.to(pill, { scaleX: 1, duration: 0.25, ease: 'power2.out' }, t + 0.25)
        tl.to(pill, { fill: '#F0CFE6', duration: 0.18, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t + 0.45)
      })

      // 5. total rule + price tag
      tl.to(rule, { attr: { width: 270 }, duration: 0.45, ease: 'power1.inOut' }, 3.85)
      tl.to(tag, { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)' }, 4.15)

      // 6. the quote goes back
      tl.to(back, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' }, 4.55)

      // 7. fade out
      tl.to(scene, { opacity: 0, duration: 0.5, ease: 'power1.in' }, FADE_AT)

      if (seek != null) {
        tl.pause(seek, false) // false → update callbacks still fire while seeking
        gsap.ticker.tick()
        return
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        tl.pause(HOLD_AT)
        spins.forEach((s) => s.pause())
        return
      }

      const onVisibility = () => (document.hidden ? tl.pause() : tl.play())
      document.addEventListener('visibilitychange', onVisibility)
      return () => document.removeEventListener('visibilitychange', onVisibility)
    }, root)

    return () => ctx.revert()
  }, [loop, seek])

  const card = (c, title, rows, kind) => (
    <g data-card>
      <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="20" fill="#fff" stroke={BORDER} strokeWidth="1.5" />
      <text data-title x={c.x + 20} y={c.y + 65} fontSize="38" fontWeight="500" fill={MAGENTA} fontFamily={FONT}>
        {title}
      </text>
      {rows.map((r) => (
        <g key={r.y} {...{ [`data-${kind}-row`]: '' }}>
          <circle data-dot cx={c.x + 27} cy={r.y} r="8" fill={SKELETON} />
          <rect data-bar x={c.x + 49} y={r.y - 7} width={r.w} height="14" rx="7" fill={SKELETON} />
          {kind === 'quote' && <rect data-pill x={c.x + 241} y={r.y - 7} width="47" height="14" rx="7" fill={SKELETON} />}
        </g>
      ))}
    </g>
  )

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" role="img" aria-label="Sales: a request for quote goes in and a priced quote comes back">
        <defs>
          {DISCS.map((d) => (
            <linearGradient key={d.id} id={`${uid}-disc-${d.id}`} x1="0" y1="0.5" x2="1" y2="0.5">
              <stop offset="0" stopColor={d.from} />
              <stop offset="1" stopColor={d.to} />
            </linearGradient>
          ))}
          <linearGradient id={`${uid}-icon`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0.1" stopColor={PURPLE} />
            <stop offset="0.6" stopColor={MAGENTA} />
            <stop offset="1" stopColor={ORANGE} />
          </linearGradient>
          <linearGradient id={`${uid}-tag`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0.15" stopColor={PURPLE} />
            <stop offset="1" stopColor={MAGENTA} />
          </linearGradient>
          <clipPath id={`${uid}-rule`}>
            <rect data-rule-clip x="905" y="430" width="270" height="12" />
          </clipPath>
        </defs>

        <g data-scene>
          {/* backdrop discs with their dashed rings */}
          {DISCS.map((d) => (
            <g key={d.id}>
              <circle data-disc cx={d.cx} cy={d.cy} r={d.r} fill={`url(#${uid}-disc-${d.id})`} />
              <circle data-ring cx={d.cx} cy={d.cy} r={d.ring} stroke="#EFC2D4" strokeWidth="1.5" strokeDasharray="7 7" />
            </g>
          ))}

          {card(RFQ, 'RFQ', RFQ_ROWS, 'rfq')}
          {card(QUOTE, 'Price quote', QUOTE_ROWS, 'quote')}

          {/* clipboard with a price list */}
          <g data-clipboard>
            <rect x="727" y="455" width="41" height="42" rx="4" fill={`url(#${uid}-icon)`} />
            <rect x="740" y="450.5" width="15" height="8" rx="2.5" fill={`url(#${uid}-icon)`} stroke="#fff" strokeWidth="1.5" />
            <text x="741" y="485.5" textAnchor="middle" fontSize="19" fontWeight="700" fill="#fff" fontFamily={FONT}>
              $
            </text>
            <path d="M750 471.5H762M750 478H762M750 484.5H758" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* dashed total rule (drawn by widening its clip) */}
          <path d="M906 436H1175" stroke="#9B2C8E" strokeOpacity="0.75" strokeWidth="2" strokeDasharray="6 5" clipPath={`url(#${uid}-rule)`} />

          {/* price tag */}
          <g data-tag>
            <path d="M1153.5 456H1170.5C1172.4 456 1174 457.6 1174 459.5V476.5L1152 498.5L1130.5 477L1153.5 456Z" fill={`url(#${uid}-tag)`} />
            <circle cx="1162.5" cy="467.5" r="3.6" fill="#fff" />
          </g>

          {/* → request, ← quote */}
          <path data-arrow="to" d="M803 311H831M823 303L831 311L823 319" stroke={PURPLE} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path data-arrow="back" d="M883 350H854M862 342L854 350L862 358" stroke={ORANGE} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  )
}
