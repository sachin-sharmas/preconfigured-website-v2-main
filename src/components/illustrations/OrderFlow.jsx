'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * OrderFlow — Workflows panel illustration for the Order Management tab.
 * Artwork: Figma v2 frame 2626:693 "five_stage_growth_journey_editable 2" (841×330, the SVG's own
 * space): two soft arcs fading to white, four 79px white circles with the brand-gradient ring and a
 * gradient icon (mail, price tag, order document, send), joined by purple lines with an orange dot at
 * each end, and a two-line Inter 17px label under each circle.
 * Motion: rebuilt frame by frame from the reference video "NEW 5/New/4_1.mp4" (1920×756, 30fps, 7.0s).
 * Times below are seconds in that video. It plays once each time the tab is shown (the parent
 * remounts it) and then holds the finished diagram.
 *
 *  0.00  the outer arc rises from the bottom of the panel (wide and low, then up to full height), the
 *        inner one from 0.35 (settled ≈0.9)
 *  1.00  step 1; every later step starts 1.667s after the one before (2.67, 4.33, 6.00). Within a step:
 *        +0.00  the circle grows in (0.27s)
 *        +0.27  the icon pops in, slightly tilted, and levels out (0.25s)
 *        +0.40  the label fades in (0.25s)
 *        +0.80  the orange dot appears on the circle's right edge
 *        +0.93  the icon's white detail draws (envelope flap, tag hole, document lines, send stroke)
 *        +1.20  the line runs to the next step, fast then easing (0.42s); the dot at its far end pops
 *               as it arrives, exactly when the next circle starts
 *  7.00  end of the clip (the last icon's detail finishes just after)
 *
 * With reduced motion the finished diagram is shown without movement.
 * Props: className, seek (dev only: pause the timeline at this second)
 */

const FONT = 'var(--font-sans)'
const Y = 190.64
const R = 39.64
const FIRST = 1.0
const STEP = 1.667

const STEPS = [
  { id: 'mail', cx: 144.64, lx: 140.8, label: ['Read PO', 'from email'] },
  { id: 'tag', cx: 329.2, lx: 325.5, label: ['Matched', 'contact pricing'] },
  { id: 'doc', cx: 513.2, lx: 513.3, label: ['Created order', 'in ERP'] },
  { id: 'send', cx: 697.2, lx: 695.5, label: ['Sent', 'confirmation'] },
]
// connector after step i: line from x to x + 99, dots (r 4) at x − 1 and x + 98
const LINKS = [188.56, 372.56, 556.56]

const BRAND_STOPS = (
  <>
    <stop offset="0.05" stopColor="#690375" />
    <stop offset="0.6" stopColor="#CB429F" />
    <stop offset="1" stopColor="#E84C20" />
  </>
)
const ICON_STOPS = (
  <>
    <stop offset="0.15" stopColor="#690375" />
    <stop offset="0.6" stopColor="#CB429F" />
    <stop offset="1" stopColor="#E84C20" />
  </>
)

function Icon({ id }) {
  // the filled shape pops in first; the white [data-detail] strokes draw a moment later
  if (id === 'mail')
    return (
      <>
        <rect x="124.56" y="178" width="41.01" height="26.03" rx="4.2" fill="url(#of-icon-mail)" />
        <path data-detail d="M126.6 180.4L145.06 192L163.5 180.4" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
      </>
    )
  if (id === 'tag')
    return (
      <>
        <path d="M345.694 172.978L328.352 172L306 194.352L324.32 212.672L346.672 190.32L345.694 172.978Z" fill="url(#of-icon-tag)" />
        <circle data-detail="pop" cx="335.39" cy="183.28" r="3.24" fill="#fff" />
      </>
    )
  if (id === 'doc')
    return (
      <>
        <rect x="499" y="172" width="29" height="37" rx="2.03" fill="url(#of-icon-doc)" />
        {[181.45, 190.5, 199.55].map((y) => (
          <path key={y} data-detail d={`M505.48 ${y}H521.52`} stroke="#fff" strokeWidth="2.27" pathLength={1} />
        ))}
      </>
    )
  return (
    <>
      <path
        d="M708.391 175.285C709.912 174.688 711.642 175.047 712.797 176.2C713.953 177.353 714.313 179.082 713.716 180.598L702.37 209.401C701.718 211.058 700.068 212.105 698.288 211.992C696.507 211.878 695.004 210.631 694.568 208.905L691.811 198.006C691.687 197.517 691.303 197.135 690.812 197.014L680.12 194.376C678.386 193.947 677.127 192.448 677.009 190.668C676.891 188.886 677.94 187.234 679.604 186.581L708.391 175.285Z"
        fill="url(#of-icon-send)"
      />
      <path data-detail d="M703.71 185.3L695.5 193.5" stroke="#fff" strokeWidth="2.74" strokeLinecap="round" pathLength={1} />
    </>
  )
}

export default function OrderFlow({ className = '', seek }) {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const arcs = q('[data-arc]') // outer, inner
      const steps = STEPS.map((s) => {
        const el = q(`[data-step="${s.id}"]`)[0]
        return {
          s,
          origin: `${s.cx} ${Y}`,
          circle: el.querySelector('[data-circle]'),
          icon: el.querySelector('[data-icon]'),
          details: [...el.querySelectorAll('[data-detail]')],
          label: el.querySelector('text'),
        }
      })
      const links = LINKS.map((x, i) => {
        const el = q(`[data-link="${i}"]`)[0]
        return { x, line: el.querySelector('[data-line]'), a: el.querySelector('[data-dot-a]'), b: el.querySelector('[data-dot-b]') }
      })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches && seek == null) return // finished diagram as drawn

      // the arcs rise from the bottom edge: wide and low at first, then up to full height
      gsap.set(arcs, { opacity: 0, scaleX: 0.72, scaleY: 0.3, svgOrigin: '421.3 330' })
      steps.forEach(({ origin, circle, icon, details, label }) => {
        gsap.set(circle, { opacity: 0, scale: 0.2, svgOrigin: origin })
        gsap.set(icon, { scale: 0, rotation: -9, svgOrigin: origin })
        details.forEach((d) =>
          d.dataset.detail === 'pop'
            ? gsap.set(d, { scale: 0, svgOrigin: `${d.getAttribute('cx')} ${d.getAttribute('cy')}` })
            : gsap.set(d, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } }),
        )
        gsap.set(label, { opacity: 0 })
      })
      links.forEach(({ x, line, a, b }) => {
        gsap.set(line, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        gsap.set(a, { scale: 0, svgOrigin: `${x - 1} 190` })
        gsap.set(b, { scale: 0, svgOrigin: `${x + 98} 190` })
      })

      // lazy: false → every tween writes to the DOM on the tick it starts, so seeking is exact
      const tl = gsap.timeline({ defaults: { lazy: false } })

      // arcs
      arcs.forEach((a, i) => {
        tl.to(a, { opacity: 1, duration: 0.3, ease: 'power1.out' }, i * 0.35)
        tl.to(a, { scaleX: 1, scaleY: 1, duration: 0.85 - i * 0.25, ease: 'power2.out' }, i * 0.35)
      })

      // steps
      steps.forEach(({ circle, icon, details, label }, i) => {
        const t = FIRST + i * STEP
        tl.to(circle, { opacity: 1, duration: 0.17, ease: 'none' }, t)
        tl.to(circle, { scale: 1, duration: 0.27, ease: 'power1.out' }, t)
        tl.to(icon, { scale: 1, rotation: 0, duration: 0.25, ease: 'power2.out' }, t + 0.27)
        tl.to(label, { opacity: 1, duration: 0.25, ease: 'power1.out' }, t + 0.4)
        details.forEach((d, k) =>
          d.dataset.detail === 'pop'
            ? tl.to(d, { scale: 1, duration: 0.18, ease: 'back.out(2)' }, t + 0.93)
            : tl.to(d, { attr: { 'stroke-dashoffset': 0 }, duration: 0.2, ease: 'power1.inOut' }, t + 0.93 + k * 0.06),
        )
        const link = links[i]
        if (!link) return
        tl.to(link.a, { scale: 1, duration: 0.1, ease: 'back.out(2)' }, t + 0.8)
        tl.to(link.line, { attr: { 'stroke-dashoffset': 0 }, duration: 0.42, ease: 'power2.out' }, t + 1.2)
        tl.to(link.b, { scale: 1, duration: 0.1, ease: 'back.out(2)' }, t + STEP - 0.03)
      })

      if (seek != null) {
        tl.pause(seek, false)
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
  }, [seek])

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 841 330"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        role="img"
        aria-label="Order management: read PO from email, matched contract pricing, created order in ERP, sent confirmation"
      >
        <defs>
          <linearGradient id="of-fade" x1="420.5" y1="134" x2="420.5" y2="373" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" stopOpacity="0" />
            <stop offset="0.36" stopColor="#fff" stopOpacity="0.59" />
            <stop offset="0.69" stopColor="#fff" />
          </linearGradient>
          <linearGradient id="of-ring" x1="0" y1="0.37" x2="1" y2="0.63">{BRAND_STOPS}</linearGradient>
          <linearGradient id="of-icon-mail" x1="0" y1="0.37" x2="1.3" y2="0.8">{ICON_STOPS}</linearGradient>
          <linearGradient id="of-icon-tag" x1="0" y1="0.37" x2="1.24" y2="0.66">{ICON_STOPS}</linearGradient>
          <linearGradient id="of-icon-doc" x1="0" y1="0.37" x2="1.39" y2="0.84">{ICON_STOPS}</linearGradient>
          <linearGradient id="of-icon-send" x1="0" y1="0.37" x2="1.02" y2="0.74">{ICON_STOPS}</linearGradient>
          {/* soft plum shadow under each circle: a plain gradient disc (a blur filter here made the build stutter) */}
          <radialGradient id="of-shadow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.5" stopColor="#81137F" stopOpacity="0.11" />
            <stop offset="1" stopColor="#81137F" stopOpacity="0" />
          </radialGradient>
          <clipPath id="of-clip">
            <rect width="841" height="330" />
          </clipPath>
        </defs>

        <g clipPath="url(#of-clip)">
          {/* arcs (Figma "Group 127": frame 43% × group 83% opacity) and the fade over their lower half: it fades to white, the
              colour of the Workflows panel this sits on */}
          <g opacity="0.357">
            <ellipse data-arc cx="421.32" cy="247.93" rx="306.22" ry="233.93" fill="#C277C4" fillOpacity="0.19" />
            <ellipse data-arc cx="421.32" cy="241.73" rx="245.39" ry="187.45" fill="#E74C22" fillOpacity="0.11" />
          </g>
          <rect y="134" width="841" height="196" fill="url(#of-fade)" />

          {/* steps */}
          {STEPS.map((s) => (
            <g key={s.id} data-step={s.id}>
              <g data-circle>
                <circle cx={s.cx + 3} cy={Y + 7} r={R + 13} fill="url(#of-shadow)" />
                <circle cx={s.cx} cy={Y} r={R} fill="#fff" stroke="url(#of-ring)" strokeWidth="1.72" />
              </g>
              <g data-icon>
                <Icon id={s.id} />
              </g>
              <text x={s.lx} y="269.7" textAnchor="middle" fontSize="17.24" fill="#0F172A" fontFamily={FONT}>
                {s.label.map((l, i) => (
                  <tspan key={l} x={s.lx} dy={i ? 20.9 : 0}>
                    {l}
                  </tspan>
                ))}
              </text>
            </g>
          ))}
          {/* connectors (after the steps: the dots sit on the rings) */}
          {LINKS.map((x, i) => (
            <g key={x} data-link={i}>
              <path data-line d={`M${x} 190H${x + 99}`} stroke="#690375" strokeWidth="1.72" pathLength={1} />
              <circle data-dot-a cx={x - 1} cy="190" r="4" fill="#E84C20" />
              <circle data-dot-b cx={x + 98} cy="190" r="4" fill="#E84C20" />
            </g>
          ))}

        </g>
      </svg>
    </div>
  )
}
