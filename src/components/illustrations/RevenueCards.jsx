'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * RevenueCards — Workflows panel illustration for the Revenue Management tab.
 * Artwork: the v2 design "Revenue management.png" (1682×660, drawn straight on white; coordinates are
 * that image's own pixels): two 584×526 mist cards (24px radius, 1px #F0D2E7 border), plum Inter 30px
 * titles, a big value (orange "↑ 62%", magenta "– 18%"), a dashed purple target line and eleven bars
 * that run from peach to pink and fade out towards the bottom. The bar the value refers to is dark purple
 * with a white notch and a small gradient-ringed label above it.
 *
 *  0.00  card 1 rises in, card 2 0.2s later; titles follow (0.3 / 0.5)
 *  0.50  card 1: the target line draws; bars grow from the baseline left → right 0.07s apart
 *  0.80  card 2: the same
 *  1.70  card 1: the 62% bar turns dark, its label pops, the ↑ arrow draws and the value counts to 62%
 *  2.40  card 2: the last bar turns dark, its label pops, the dash grows and the value counts to 18%
 *  3.60  the two labels give a light bounce; holds
 *  7.30  everything fades out; 7.9 end (loops, or calls onComplete)
 *
 * With reduced motion the finished picture is shown without movement.
 * Props: className, loop (default true), seek (dev only: pause at this second), onComplete
 */

const W = 1682
const H = 660
const FONT = 'var(--font-sans)'
const ORANGE = '#E84C20'
const MAGENTA = '#CB429F'
const PLUM = '#2C0E37'
const BASE = 556
const BAR_W = 34
const PITCH = 48

// bar tops measured from the design; `hit` = the dark bar the value points at
const CARDS = [
  {
    id: 'c1',
    x: 244,
    title: ['Acme Corp: 62% of volume', 'commitment with one quarter left'],
    value: 62,
    color: ORANGE,
    target: 329,
    tops: [482, 466, 452, 440, 422, 406, 390, 376, 360, 342, 330],
    hit: 6,
    label: '62%',
    at: 0.5,
    reveal: 1.7,
  },
  {
    id: 'c2',
    x: 856,
    title: ['Valves, EMEA:', 'Orders down 18% vs plan'],
    value: 18,
    color: MAGENTA,
    target: 342,
    tops: [464, 428, 406, 376, 342, 364, 406, 428, 454, 478, 494],
    hit: 10,
    label: '-18%',
    at: 0.8,
    reveal: 2.4,
  },
]
const CARD_Y = 68
const CARD_W = 584
const CARD_H = 526
const HOLD_AT = 4.2
const FADE_AT = 7.3

// peach → pink across the eleven bars
const mix = (a, b, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [ca, cb] = [p(a), p(b)]
  return `#${ca.map((v, i) => Math.round(v + (cb[i] - v) * t).toString(16).padStart(2, '0')).join('')}`
}
const barColor = (i) => mix('#F7C9A9', '#E7ACD0', i / 10)

export default function RevenueCards({ className = '', loop = true, seek, onComplete }) {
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
      const cards = CARDS.map((c) => {
        const el = q(`[data-card="${c.id}"]`)[0]
        return {
          c,
          el,
          title: el.querySelector('[data-title]'),
          value: el.querySelector('[data-value]'),
          sign: el.querySelector('[data-sign]'),
          target: el.querySelector('[data-target]'),
          bars: [...el.querySelectorAll('[data-bar]')],
          dark: el.querySelector('[data-dark]'),
          label: el.querySelector('[data-label]'),
        }
      })

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        cards.forEach(({ c, el, title, value, sign, target, bars, dark, label }) => {
          const hx = c.x + 36 + c.hit * PITCH + BAR_W / 2
          gsap.set(el, { opacity: 0, y: 26 })
          gsap.set(title, { opacity: 0 })
          gsap.set(value, { opacity: 0 })
          value.textContent = '0%'
          if (c.id === 'c1') gsap.set(sign, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
          else gsap.set(sign, { scaleX: 0, svgOrigin: `${c.x + 33} 241` })
          gsap.set(target, { attr: { width: 0 } })
          bars.forEach((b) => gsap.set(b, { scaleY: 0, svgOrigin: `${Number(b.getAttribute('x')) + BAR_W / 2} ${BASE}` }))
          gsap.set(dark, { opacity: 0 })
          gsap.set(label, { opacity: 0, scale: 0.4, y: 0, svgOrigin: `${hx} ${c.tops[c.hit] - 10}` })
        })
      }
      reset()

      const tl = gsap.timeline({
        repeat: loop ? -1 : 0,
        repeatDelay: 0.2,
        onRepeat: reset,
        onComplete: () => onCompleteRef.current?.(), // fires after the fade-out when loop is false
        defaults: { lazy: false },
      })

      cards.forEach(({ c, el, title, value, sign, target, bars, dark, label }, k) => {
        // card + title
        tl.to(el, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, k * 0.2)
        tl.to(title, { opacity: 1, duration: 0.35 }, 0.3 + k * 0.2)

        // target line + bars
        tl.to(target, { attr: { width: 520 }, duration: 0.6, ease: 'power1.inOut' }, c.at)
        bars.forEach((b, i) => tl.to(b, { scaleY: 1, duration: 0.45, ease: 'power3.out' }, c.at + i * 0.07))

        // the bar that matters turns dark, its label pops, the value counts up
        tl.to(dark, { opacity: 1, duration: 0.35, ease: 'power1.out' }, c.reveal)
        tl.to(label, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, c.reveal + 0.15)
        tl.to(value, { opacity: 1, duration: 0.3 }, c.reveal)
        if (c.id === 'c1') tl.to(sign, { attr: { 'stroke-dashoffset': 0 }, duration: 0.45, ease: 'power2.out' }, c.reveal)
        else tl.to(sign, { scaleX: 1, duration: 0.35, ease: 'power2.out' }, c.reveal)
        const n = { v: 0 }
        tl.to(n, { v: c.value, duration: 1.1, ease: 'power2.out', onUpdate: () => (value.textContent = `${Math.round(n.v)}%`) }, c.reveal)

        // a light bounce on the label
        tl.to(label, { y: -6, duration: 0.18, ease: 'power1.out', yoyo: true, repeat: 1 }, 3.6 + k * 0.2)
      })

      tl.to(scene, { opacity: 0, duration: 0.6, ease: 'power1.in' }, FADE_AT)

      if (seek != null) {
        tl.pause(seek, false)
        gsap.ticker.tick()
        return
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        tl.pause(HOLD_AT)
        return
      }

      const onVisibility = () => (document.hidden ? tl.pause() : tl.play())
      document.addEventListener('visibilitychange', onVisibility)
      return () => document.removeEventListener('visibilitychange', onVisibility)
    }, root)

    return () => ctx.revert()
  }, [loop, seek])

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        role="img"
        aria-label="Revenue management: Acme Corp at 62% of volume commitment with one quarter left; Valves EMEA orders down 18% vs plan"
      >
        <defs>
          {/* each bar: its colour at the top, fading out towards the baseline */}
          {Array.from({ length: 11 }, (_, i) => (
            <linearGradient key={i} id={`${uid}-bar-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={barColor(i)} />
              <stop offset="0.55" stopColor={barColor(i)} stopOpacity="0.6" />
              <stop offset="1" stopColor={barColor(i)} stopOpacity="0" />
            </linearGradient>
          ))}
          <linearGradient id={`${uid}-dark`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#690375" />
            <stop offset="0.45" stopColor="#7A1180" />
            <stop offset="0.8" stopColor="#D98BC6" stopOpacity="0.85" />
            <stop offset="1" stopColor="#E9A5D2" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-ring`} x1="0" y1="0.5" x2="1" y2="0.5">
            <stop offset="0" stopColor="#690375" />
            <stop offset="0.6" stopColor="#CB429F" />
            <stop offset="1" stopColor="#E84C20" />
          </linearGradient>
          {CARDS.map((c) => (
            <clipPath key={c.id} id={`${uid}-target-${c.id}`}>
              <rect data-target x={c.x + 34} y={c.target - 4} width="520" height="8" />
            </clipPath>
          ))}
        </defs>

        <g data-scene>
          {CARDS.map((c) => {
            const barX = (i) => c.x + 36 + i * PITCH
            const hitX = barX(c.hit)
            const hitTop = c.tops[c.hit]
            const cx = hitX + BAR_W / 2
            const lw = c.label.length > 3 ? 70 : 73
            return (
              <g key={c.id} data-card={c.id}>
                <rect x={c.x} y={CARD_Y} width={CARD_W} height={CARD_H} rx="24" fill="#F9F7FA" stroke="#F0D2E7" strokeWidth="1.5" />

                <text data-title x={c.x + 37} y="132" fontSize="30" fill={PLUM} fontFamily={FONT}>
                  {c.title.map((l, i) => (
                    <tspan key={l} x={c.x + 37} dy={i ? 38 : 0}>
                      {l}
                    </tspan>
                  ))}
                </text>

                {/* value: ↑ 62% / – 18% */}
                {c.id === 'c1' ? (
                  <path data-sign d={`M${c.x + 56} 268V215M${c.x + 36} 235L${c.x + 56} 215L${c.x + 76} 235`} stroke={c.color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
                ) : (
                  <rect data-sign x={c.x + 33} y="238" width="47" height="6" fill={c.color} />
                )}
                <text data-value x={c.id === 'c1' ? c.x + 100 : c.x + 99} y="272" fontSize="80" fontWeight="600" letterSpacing="1" fill={c.color} fontFamily={FONT}>
                  0%
                </text>

                {/* dashed target line (drawn by widening its clip) */}
                <path d={`M${c.x + 36} ${c.target}H${c.x + 552}`} stroke="#A03584" strokeOpacity="0.8" strokeWidth="2" strokeDasharray="7 6" clipPath={`url(#${uid}-target-${c.id})`} />

                {/* bars */}
                {c.tops.map((top, i) => (
                  <rect key={i} data-bar x={barX(i)} y={top} width={BAR_W} height={BASE - top} rx="6" fill={`url(#${uid}-bar-${i})`} />
                ))}
                {/* the dark bar sits over its pink one and fades in once the bars have grown */}
                <g data-dark>
                  <rect x={hitX} y={hitTop} width={BAR_W} height={BASE - hitTop} rx="6" fill={`url(#${uid}-dark)`} />
                  <circle cx={cx} cy={hitTop} r="3.5" fill="#fff" />
                </g>

                {/* label bubble */}
                <g data-label>
                  <path
                    d={`M${cx - lw / 2 + 15} ${hitTop - 47}H${cx + lw / 2 - 15}A15 15 0 0 1 ${cx + lw / 2 - 15} ${hitTop - 17}H${cx + 6}L${cx} ${hitTop - 10}L${cx - 6} ${hitTop - 17}H${cx - lw / 2 + 15}A15 15 0 0 1 ${cx - lw / 2 + 15} ${hitTop - 47}Z`}
                    fill="#fff"
                    stroke={`url(#${uid}-ring)`}
                    strokeWidth="1.5"
                  />
                  <text x={cx} y={hitTop - 25.5} textAnchor="middle" fontSize="18" fill="#0F172A" fontFamily={FONT}>
                    {c.label}
                  </text>
                </g>
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )
}
