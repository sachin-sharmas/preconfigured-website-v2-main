'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * SystemsCircles — the "Deep understanding of your problems" card (home showcase).
 * Artwork: Figma v2 frame 2605:1603 "five_stage_growth_journey_editable 5" (427×244, the SVG's own
 * space). Motion: rebuilt frame by frame from the reference video "NEW 5/New/2_1.mp4" (1920×1104,
 * 30fps, 10.0s). Times below are seconds in that video.
 *
 *  0.03  the three team pills fade in and widen one after another (0.03, 0.17, 0.30)
 *  0.37  Sales: label fades in, its three bars grow one by one (0.47, 0.57, 0.67)
 *  0.47  Service: the wrench grows in, label at 0.60
 *  0.73  Finance: label, then the two coin stacks build from the bottom up (0.80–1.05)
 *  0.87  the three soft discs rise from behind the pills: left 0.87, middle 1.07, right 1.27
 *  1.53  the five system circles fly up from the pill row to their places (1.53, 1.70, 1.87, 2.07,
 *        2.23; 0.7s each, fast start and long settle); their labels fade in 2.10 → 2.77
 *  2.50  the connectors draw left → right (line, then the orange dot) and the dashed link circles fade in
 *  3.70  a signal runs through the system, one step at a time:
 *        Sales rebuilds its bars (3.70) → Customer email lifts (4.35) → dot (4.75) → CRM lifts (5.30)
 *        → dot (5.80) → Service's wrench turns (6.20) → ERP lifts (6.60) → dot (6.90) → Finance
 *        rebuilds its coins (7.05) → Filed app lifts (7.55) → dot (7.95) → Dealer portal lifts (8.60)
 * 10.00  end of the clip; the scene fades out over 0.25s and the loop restarts
 *
 * Props: className, loop (default true), seek (dev only: pause the timeline at this second), onComplete
 */

const FONT = 'var(--font-sans)'
const NODE_Y = 121.27
const NODE_R = 30.5
const PILL_Y = 195.27 // vertical centre of the pill row

// system circles; `from` = where each one leaves the pill row; `at` = start second; `text` = label fade
const NODES = [
  { id: 'email', cx: 64.73, label: ['Customer', 'email'], from: [92, 157], at: 1.53, text: 2.1 },
  { id: 'crm', cx: 140.98, label: ['CRM'], from: [131, 160], at: 1.7, text: 2.27 },
  { id: 'erp', cx: 217.23, label: ['ERP'], from: [218, 162], at: 1.87, text: 2.43 },
  { id: 'field', cx: 293.48, label: ['Filed app'], from: [303, 163], at: 2.07, text: 2.6 },
  { id: 'dealer', cx: 369.73, label: ['Dealer', 'portal'], from: [330, 163], at: 2.23, text: 2.77 },
]
// connector between node i and i+1: 14px purple line and a 4px orange dot at its right end
const LINKS = [96.23, 172.23, 248.23, 324.23]
// dashed link circles (77.2px), centred between neighbouring systems
const ORBITS = [100.84, 177.84, 254.84, 331.84]
// soft discs (160px): left and right peach, middle pink
const DISCS = [
  { id: 'left', cx: 136.27, fill: 'url(#sc-disc-left)', opacity: 0.45, at: 0.87 },
  { id: 'mid', cx: 215.23, fill: 'url(#sc-disc-mid)', opacity: 0.6, at: 1.07 },
  { id: 'right', cx: 296.26, fill: 'url(#sc-disc-right)', opacity: 0.45, at: 1.27 },
]
const PILLS = [
  { id: 'sales', x: 80.23, label: 'Sales', lx: 116.23, at: 0.03 },
  { id: 'service', x: 174.23, label: 'Service', lx: 209.23, at: 0.17 },
  { id: 'finance', x: 268.23, label: 'Finance', lx: 303.23, at: 0.3 },
]

const BAR_D = [
  ['91.23 195.04', 'M3.73992 0L0.62332 0C0.27907 0 0 0.277127 0 0.61898L0 5.77715C0 6.119 0.27907 6.39613 0.62332 6.39613L3.73992 6.39613C4.08417 6.39613 4.36324 6.119 4.36324 5.77715L4.36324 0.61898C4.36324 0.277127 4.08417 0 3.73992 0Z'],
  ['97.05 191.49', 'M3.73992 0L0.62332 0C0.27907 0 0 0.277127 0 0.61898L0 9.69735C0 10.0392 0.27907 10.3163 0.62332 10.3163L3.73992 10.3163C4.08417 10.3163 4.36324 10.0392 4.36324 9.69735L4.36324 0.61898C4.36324 0.277127 4.08417 0 3.73992 0Z'],
  ['102.88 187.77', 'M3.73992 0L0.62332 0C0.27907 0 0 0.277127 0 0.61898L0 13.4112C0 13.7531 0.27907 14.0302 0.62332 14.0302L3.73992 14.0302C4.08417 14.0302 4.36324 13.7531 4.36324 13.4112L4.36324 0.61898C4.36324 0.277127 4.08417 0 3.73992 0Z'],
]
const WRENCH_D =
  'M15.5007 4.27559L13.3313 5.8584C13.1655 5.97945 12.9444 5.99524 12.7628 5.89919L11.1889 5.06699C11.0422 4.98937 10.9396 4.84858 10.9106 4.68544L10.5987 2.93293C10.5626 2.73031 10.6455 2.52505 10.8113 2.40401L12.9971 0.809334C13.1991 0.661972 13.1551 0.344226 12.9188 0.261333C11.1298 -0.366933 9.0322 0.136997 7.74261 1.77968C6.70168 3.10659 6.50428 4.90981 7.14187 6.42031L0.485692 12.2648C-0.134127 12.8088 -0.165053 13.764 0.41792 14.3469L1.65294 15.5817C2.23656 16.1652 3.1913 16.1343 3.73607 15.5139L9.58289 8.85703C11.264 9.57082 13.2814 9.24846 14.6527 7.87747C15.5791 6.9512 16.0252 5.72953 15.9989 4.51644C15.993 4.26711 15.7027 4.12823 15.5007 4.27559ZM3.27548 14.0397C2.91228 14.4028 2.32405 14.4028 1.96084 14.0397C1.59762 13.6766 1.59764 13.0884 1.96084 12.7253C2.32403 12.3621 2.91227 12.3621 3.27548 12.7253C3.63869 13.0884 3.63868 13.6765 3.27548 14.0397Z'
// coin stacks in build order: left stack bottom → top, then right stack bottom → top
const COIN_SIDE = 'M0 0L0 1.51861C0 2.29099 1.80232 3.14082 4.22206 3.14082C6.6418 3.14082 8.44412 2.29099 8.44412 1.51861L8.44412 0C7.54296 0.643652 6.02428 1.08113 4.22206 1.08113C2.42075 1.08113 0.875927 0.66878 0 0Z'
const COIN_TOP = 'M4.22206 3.24442C6.64191 3.24442 8.44412 2.39459 8.44412 1.62221C8.44412 0.849826 6.6418 0 4.22206 0C1.80222 0 0 0.849826 0 1.62221C0 2.39459 1.80232 3.24442 4.22206 3.24442Z'
const COINS = [
  ['278.23 199.49', COIN_SIDE, 'url(#sc-coin-a)'],
  ['278.23 196.58', COIN_SIDE, 'url(#sc-coin-a)'],
  ['278.23 193.59', COIN_TOP, 'url(#sc-coin-a)'],
  ['287.79 199.49', COIN_SIDE, 'url(#sc-coin-b)'],
  ['287.79 196.58', COIN_SIDE, 'url(#sc-coin-b)'],
  ['287.79 193.67', COIN_SIDE, 'url(#sc-coin-b)'],
  ['287.79 190.79', COIN_SIDE, 'url(#sc-coin-b)'],
  ['287.79 187.77', COIN_TOP, 'url(#sc-coin-b)'],
]

const BRAND_STOPS = (
  <>
    <stop offset="0.05" stopColor="#690375" />
    <stop offset="0.6" stopColor="#CB429F" />
    <stop offset="1" stopColor="#E84C20" />
  </>
)

export default function SystemsCircles({ className = '', loop = true, seek, onComplete }) {
  const rootRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const scene = q('[data-scene]')
      const pills = PILLS.map((p) => ({
        p,
        el: q(`[data-pill="${p.id}"]`)[0],
        shape: q(`[data-pill="${p.id}"] [data-pill-shape]`)[0],
        label: q(`[data-pill="${p.id}"] text`)[0],
      }))
      const bars = q('[data-bar]')
      const wrench = q('[data-wrench]')[0]
      const coins = q('[data-coin]')
      const discs = DISCS.map((d) => ({ d, el: q(`[data-disc="${d.id}"]`)[0] }))
      const nodes = NODES.map((n) => ({
        n,
        el: q(`[data-node="${n.id}"]`)[0],
        text: q(`[data-node="${n.id}"] text`)[0],
        origin: `${n.cx} ${NODE_Y}`,
      }))
      const links = LINKS.map((x, i) => ({
        x,
        line: q(`[data-link="${i}"] [data-link-line]`)[0],
        dot: q(`[data-link="${i}"] [data-link-dot]`)[0],
      }))
      const orbits = q('[data-orbit]')

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        pills.forEach(({ p, el, shape, label }) => {
          gsap.set(el, { y: 0 })
          gsap.set(shape, { opacity: 0, scaleX: 0.62, svgOrigin: `${p.x + 43} ${PILL_Y}` })
          gsap.set(label, { opacity: 0 })
        })
        bars.forEach((b) => gsap.set(b, { scaleY: 0, svgOrigin: b.dataset.origin }))
        gsap.set(wrench, { scale: 0, rotation: 0, svgOrigin: '193.23 195.2' })
        coins.forEach((c) => gsap.set(c, { opacity: 0, y: -3 }))
        discs.forEach(({ d, el }) => gsap.set(el, { opacity: 0, scale: 0.22, svgOrigin: `${d.cx} 190` }))
        nodes.forEach(({ n, el, text, origin }) => {
          gsap.set(el, { opacity: 0, scale: 0.55, x: n.from[0] - n.cx, y: n.from[1] - NODE_Y, svgOrigin: origin })
          gsap.set(text, { opacity: 0 })
        })
        links.forEach(({ x, line, dot }) => {
          gsap.set(line, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
          gsap.set(dot, { scale: 0, svgOrigin: `${x + 12} 121.77` })
        })
        gsap.set(orbits, { opacity: 0 })
      }
      reset()

      // lazy: false → every tween writes to the DOM on the tick it starts, so seeking is exact
      const tl = gsap.timeline({
        repeat: loop ? -1 : 0,
        onRepeat: reset,
        onComplete: () => onCompleteRef.current?.(), // fires after the fade-out when loop is false
        defaults: { lazy: false },
      })

      const growBars = (at) => bars.forEach((b, i) => tl.to(b, { scaleY: 1, duration: 0.13, ease: 'power2.out' }, at + i * 0.1))
      const stackCoins = (at) => coins.forEach((c, i) => tl.to(c, { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' }, at + i * 0.03))
      const lift = (el, at, hold = 0.2) => {
        tl.to(el, { y: -2, scale: 1.04, duration: 0.12, ease: 'power2.out' }, at)
        tl.to(el, { y: 0, scale: 1, duration: 0.16, ease: 'power2.inOut' }, at + 0.12 + hold)
      }
      const hop = (el, at) => {
        tl.to(el, { y: -1.2, duration: 0.12, ease: 'power2.out' }, at)
        tl.to(el, { y: 0, duration: 0.16, ease: 'power2.inOut' }, at + 0.24)
      }
      const blip = (dot, at) => {
        tl.to(dot, { scale: 1.7, duration: 0.1, ease: 'power2.out' }, at)
        tl.to(dot, { scale: 1, duration: 0.16, ease: 'power2.inOut' }, at + 0.1)
      }

      // 1. pills
      pills.forEach(({ p, shape }) => {
        tl.to(shape, { opacity: 1, duration: 0.12, ease: 'power1.out' }, p.at)
        tl.to(shape, { scaleX: 1, duration: 0.2, ease: 'power2.out' }, p.at)
      })

      // 2. pill contents
      tl.to(pills[0].label, { opacity: 1, duration: 0.13 }, 0.37)
      growBars(0.47)
      tl.to(wrench, { scale: 1, duration: 0.25, ease: 'power2.inOut' }, 0.47)
      tl.to(pills[1].label, { opacity: 1, duration: 0.13 }, 0.6)
      tl.to(pills[2].label, { opacity: 1, duration: 0.13 }, 0.73)
      stackCoins(0.8)

      // 3. discs rise from behind the pills
      discs.forEach(({ d, el }) => {
        tl.to(el, { opacity: d.opacity, duration: 0.25, ease: 'power1.out' }, d.at)
        tl.to(el, { scale: 1, duration: 0.65, ease: 'power2.out' }, d.at)
      })

      // 4. system circles fly up from the pill row, labels after they land
      nodes.forEach(({ n, el, text }) => {
        tl.to(el, { opacity: 1, duration: 0.1, ease: 'none' }, n.at)
        tl.to(el, { scale: 1, duration: 0.25, ease: 'power2.out' }, n.at)
        tl.to(el, { x: 0, y: 0, duration: 0.7, ease: 'power4.out' }, n.at)
        tl.to(text, { opacity: 1, duration: 0.13, ease: 'power1.out' }, n.text)
      })

      // 5. connectors + dashed link circles, left → right
      links.forEach(({ line, dot }, i) => {
        const at = 2.5 + i * 0.1
        tl.to(line, { attr: { 'stroke-dashoffset': 0 }, duration: 0.12, ease: 'none' }, at)
        tl.to(dot, { scale: 1, duration: 0.12, ease: 'back.out(2)' }, at + 0.08)
        tl.to(orbits[i], { opacity: 0.45, duration: 0.3, ease: 'power1.out' }, at + 0.05)
      })

      // 6. the signal: Sales → Customer email → CRM
      bars.forEach((b) => tl.to(b, { scaleY: 0, duration: 0.07, ease: 'power1.in' }, 3.7))
      growBars(3.82)
      hop(pills[0].el, 4.05)
      lift(nodes[0].el, 4.35)
      blip(links[0].dot, 4.75)
      lift(nodes[1].el, 5.3)
      blip(links[1].dot, 5.8)

      // Service → ERP
      tl.to(wrench, { rotation: -28, duration: 0.14, ease: 'power2.out' }, 6.2)
      tl.to(wrench, { rotation: 14, duration: 0.16, ease: 'power2.inOut' }, 6.34)
      tl.to(wrench, { rotation: 0, duration: 0.14, ease: 'power2.out' }, 6.5)
      hop(pills[1].el, 6.22)
      lift(nodes[2].el, 6.6, 0.12)
      blip(links[2].dot, 6.9)

      // Finance → Filed app → Dealer portal
      coins.forEach((c) => tl.to(c, { opacity: 0, y: -3, duration: 0.07, ease: 'power1.in' }, 7.05))
      stackCoins(7.17)
      hop(pills[2].el, 7.28)
      lift(nodes[3].el, 7.55)
      blip(links[3].dot, 7.95)
      lift(nodes[4].el, 8.6)

      // 7. the clip ends at 10.0; fade out and loop
      tl.to(scene, { opacity: 0, duration: 0.25, ease: 'power1.in' }, 10.0)

      if (seek != null) {
        tl.pause(seek, false) // false → update callbacks still fire while seeking
        gsap.ticker.tick()
      }

      const onVisibility = () => {
        if (document.hidden) tl.pause()
        else if (seek == null) tl.play()
      }
      document.addEventListener('visibilitychange', onVisibility)
      return () => document.removeEventListener('visibilitychange', onVisibility)
    }, root)

    return () => ctx.revert()
  }, [loop, seek])

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 427 244"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        role="img"
        aria-label="Customer email, CRM, ERP, field app and dealer portal connected across sales, service and finance"
      >
        <defs>
          {/* discs: strongest at the top, melting away towards the pills */}
          <linearGradient id="sc-disc-left" x1="0.24" y1="0.03" x2="0.66" y2="0.97">
            <stop offset="0.06" stopColor="#F04C2E" stopOpacity="0.65" />
            <stop offset="0.28" stopColor="#F04C2E" stopOpacity="0.34" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.19" />
          </linearGradient>
          <linearGradient id="sc-disc-right" x1="0.76" y1="0.03" x2="0.34" y2="0.97">
            <stop offset="0.06" stopColor="#F04C2E" stopOpacity="0.65" />
            <stop offset="0.28" stopColor="#F04C2E" stopOpacity="0.34" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.19" />
          </linearGradient>
          <linearGradient id="sc-disc-mid" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop stopColor="#CF4995" stopOpacity="0.43" />
            <stop offset="0.37" stopColor="#CF4995" stopOpacity="0.25" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="sc-ring" x1="0" y1="0.37" x2="1" y2="0.63">{BRAND_STOPS}</linearGradient>
          <linearGradient id="sc-orbit" x1="0" y1="0.5" x2="1" y2="0.5">
            <stop stopColor="#E84C20" />
            <stop offset="1" stopColor="#CB429F" />
          </linearGradient>
          {/* Sales bars: one gradient run across the three bars (purple → magenta → orange) */}
          <linearGradient id="sc-bar-0" x1="0" y1="0.37" x2="3.42" y2="0.57">{BRAND_STOPS}</linearGradient>
          <linearGradient id="sc-bar-1" x1="-0.42" y1="0.42" x2="1.58" y2="0.7">{BRAND_STOPS}</linearGradient>
          <linearGradient id="sc-bar-2" x1="-0.83" y1="0.36" x2="1" y2="0.63">{BRAND_STOPS}</linearGradient>
          <linearGradient id="sc-wrench" x1="0" y1="0.37" x2="1" y2="0.63">
            <stop offset="0.24" stopColor="#690375" />
            <stop offset="0.6" stopColor="#CB429F" />
            <stop offset="1" stopColor="#E84C20" />
          </linearGradient>
          <linearGradient id="sc-coin-a" x1="0" y1="0.37" x2="1" y2="0.63">
            <stop offset="0.21" stopColor="#690375" />
            <stop offset="0.66" stopColor="#CB429F" />
          </linearGradient>
          <linearGradient id="sc-coin-b" x1="0" y1="0.37" x2="1" y2="0.63">
            <stop offset="0.41" stopColor="#CB429F" />
            <stop offset="1" stopColor="#E84C20" />
          </linearGradient>
          <clipPath id="sc-clip">
            <rect width="427" height="244" />
          </clipPath>
        </defs>

        <g data-scene clipPath="url(#sc-clip)">
          {/* soft discs: left and right first, the pink one on top (Figma order) */}
          {[DISCS[0], DISCS[2], DISCS[1]].map((d) => (
            <circle key={d.id} data-disc={d.id} cx={d.cx} cy="122.27" r="80" fill={d.fill} opacity="0" />
          ))}

          {/* dashed link circles, behind the system circles */}
          {ORBITS.map((cx) => (
            <circle key={cx} data-orbit cx={cx} cy="121.43" r="38.6" stroke="url(#sc-orbit)" strokeWidth="1.185" strokeDasharray="4 3.2" opacity="0" />
          ))}

          {/* connectors */}
          {LINKS.map((x, i) => (
            <g key={x} data-link={i}>
              <path data-link-line d={`M${x} 121.77H${x + 14}`} stroke="#690375" strokeWidth="1" pathLength={1} />
              <circle data-link-dot cx={x + 12} cy="121.77" r="2" fill="#E84C20" />
            </g>
          ))}

          {/* system circles */}
          {NODES.map((n) => (
            <g key={n.id} data-node={n.id}>
              <circle cx={n.cx} cy={NODE_Y} r={NODE_R} fill="#fff" stroke="url(#sc-ring)" strokeWidth="1.09" />
              <text x={n.cx} y={n.label.length > 1 ? 121 : 125} textAnchor="middle" fontSize="9.4" fill="#0F172A" fontFamily={FONT}>
                {n.label.map((l, i) => (
                  <tspan key={l} x={n.cx} dy={i ? 10.5 : 0}>
                    {l}
                  </tspan>
                ))}
              </text>
            </g>
          ))}

          {/* team pills (above the circles: they emerge from behind the row) */}
          {PILLS.map((p) => (
            <g key={p.id} data-pill={p.id}>
              <rect data-pill-shape x={p.x} y="181.77" width="86" height="27" rx="13.5" fill="#fff" stroke="url(#sc-ring)" />
              {p.id === 'sales' &&
                BAR_D.map(([at, d], i) => (
                  // the outer <g> carries the static offset; the bar grows from its own bottom edge
                  <g key={at} transform={`translate(${at})`}>
                    <path data-bar data-origin={`2.18 ${[6.396, 10.316, 14.03][i]}`} d={d} fill={`url(#sc-bar-${i})`} />
                  </g>
                ))}
              {p.id === 'service' && (
                <g data-wrench>
                  <path d={WRENCH_D} transform="translate(185.23 187.2)" fill="url(#sc-wrench)" />
                </g>
              )}
              {p.id === 'finance' &&
                COINS.map(([at, d, fill]) => (
                  // the outer <g> carries the static offset, the inner path is what GSAP animates
                  <g key={at} transform={`translate(${at})`}>
                    <path data-coin d={d} fill={fill} />
                  </g>
                ))}
              <text x={p.lx} y="200.2" fontSize="10.89" fill="#0F172A" fontFamily={FONT}>
                {p.label}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
