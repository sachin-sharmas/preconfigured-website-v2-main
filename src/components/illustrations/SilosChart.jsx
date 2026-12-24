'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { REPEAT_DELAY, fadeAt, playInView, rowDelay } from './loopInRow.js'

// "AI is not bought for a team" card, Figma 3191:1045 (427×244). Geometry, colours and gradients are
// taken 1:1 from the Figma node. Loop ≈7.2s: glow + baseline, the three "silo" bars rise, "Silos"
// appears, the dashed line draws from the left dot across the bars to the "Work" dot, which pulses,
// then everything fades and restarts. Props: className, loop (default true), period / delay (see loopInRow.js), seek (pause at this second).

// Figma "Vector 27" (rotated 180°), in frame coordinates: starts at the Work dot, ends at the left dot
const ART_SCALE = 0.88 // the chart is drawn a little smaller than the Figma frame, inside the full-size glow
const CURVE = 'M323.55 72.63C323.55 72.63 289.64 75.77 267.23 98.72C244.83 121.68 209.15 117.94 182.45 116.84C123.71 114.41 115.84 104.12 86.17 132.58'
// the same curve reversed, used only to draw the dashed line left → right through a mask
const CURVE_DRAW = 'M86.17 132.58C115.84 104.12 123.71 114.41 182.45 116.84C209.15 117.94 244.83 121.68 267.23 98.72C289.64 75.77 323.55 72.63 323.55 72.63'
const BARS = [
  { id: 'b5', x: 192, y: 59.91, w: 42.33, h: 120.83, stops: [[0, '#DF646E', 0.43], [0.65, '#DF646E', 0.25], [1, '#F9F7FA', 0.15]] },
  { id: 'b9', x: 255.08, y: 47.8, w: 42.33, h: 133.18, stops: [[0.25, '#690375', 0.91], [0.5, '#931E87', 0.73], [0.74, '#CB429F', 0.49], [1, '#F9F7FA', 0.15]] },
  { id: 'b1', x: 127.97, y: 33.27, w: 42.39, h: 147.3, stops: [[0, '#F8C6AC', 1], [0.27, '#F4893B', 0.41], [0.65, '#F4893B', 0.25], [1, '#F9F7FA', 0.15]] },
]
// grow order left → right (DOM order follows Figma's layer order: bar 5, bar 9, curve, bar 1)
const GROW_ORDER = ['b1', 'b5', 'b9']
const PINK = '#CB429F'
const DOT = '#E84C20'
const WORK = { cx: 322.765, cy: 73.045 }
const LEFT = { cx: 85.385, cy: 132.395 }

export default function SilosChart({ className = '', loop = true, seek, period = 7.3, delay = 0 }) {
  const rootRef = useRef(null)
  const uid = useId().replace(/:/g, '')

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const scene = q('[data-scene]')
      const glow = q('[data-glow]')
      const base = q('[data-base]')
      const bars = GROW_ORDER.map((id) => q(`[data-bar="${id}"]`)[0])
      const silos = q('[data-silos]')
      const work = q('[data-work]')
      const dotL = q('[data-dot-left]')
      const dotW = q('[data-dot-work]')
      const draw = q('[data-draw]')
      const pulse = q('[data-pulse]')

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        gsap.set(glow, { opacity: 0 })
        gsap.set(base, { attr: { 'stroke-dashoffset': 1 } })
        gsap.set(bars, { scaleY: 0, transformOrigin: '50% 100%' })
        gsap.set([silos, work], { opacity: 0, y: 5 })
        gsap.set(dotL, { svgOrigin: `${LEFT.cx} ${LEFT.cy}`, scale: 0 })
        gsap.set(dotW, { svgOrigin: `${WORK.cx} ${WORK.cy}`, scale: 0 })
        gsap.set(draw, { attr: { 'stroke-dashoffset': 1 } })
        gsap.set(pulse, { svgOrigin: `${WORK.cx} ${WORK.cy}`, scale: 1, opacity: 0 })
      }
      reset()

      const tl = gsap.timeline({ paused: true, repeat: loop ? -1 : 0, delay: seek == null ? rowDelay(delay) : 0, repeatDelay: REPEAT_DELAY, onRepeat: reset, defaults: { lazy: false } })

      // 1. backdrop glow and the baseline
      tl.to(glow, { opacity: 1, duration: 1, ease: 'power1.out' }, 0)
      tl.to(base, { attr: { 'stroke-dashoffset': 0 }, duration: 0.7, ease: 'power2.inOut' }, 0.2)
      // 2. the three team "silos" rise, one after another
      tl.to(bars, { scaleY: 1, duration: 0.8, ease: 'power3.out', stagger: 0.2 }, 0.5)
      tl.to(silos, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 1.35)
      // 3. a line starts left of the silos and threads across them up to "Work"
      tl.to(dotL, { scale: 1, duration: 0.35, ease: 'back.out(2.4)' }, 1.9)
      tl.to(draw, { attr: { 'stroke-dashoffset': 0 }, duration: 1.5, ease: 'power1.inOut' }, 2.1)
      tl.to(dotW, { scale: 1, duration: 0.35, ease: 'back.out(2.4)' }, 3.5)
      tl.to(work, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 3.6)
      // 4. "Work" pulses
      ;[3.9, 5.1].forEach((t) =>
        tl.fromTo(pulse, { scale: 1, opacity: 0.6 }, { scale: 3.4, opacity: 0, duration: 1.1, ease: 'power1.out', immediateRender: false }, t),
      )
      // 5. fade and restart (only when looping, so a one-shot run ends on the finished frame)
      if (loop) tl.to(scene, { opacity: 0, duration: 0.4, ease: 'power1.in' }, fadeAt(period))
      else tl.to({}, { duration: 0.01 }, fadeAt(period))

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      if (seek != null) tl.pause(seek, false)
      else if (reduced) tl.pause(fadeAt(period) - 0.01, false)

      // runs only while the card is on screen, so the first loop starts from the default frame when it appears
      if (seek == null && !reduced) return playInView(tl, root)
    }, root)

    return () => ctx.revert()
  }, [loop, seek, period, delay])

  const text = { fontSize: 16, fontWeight: 600, fill: '#0F172A', fontFamily: 'var(--font-sans)', textAnchor: 'middle' }

  return (
    <div ref={rootRef} className={`h-full w-full ${className}`}>
      <svg viewBox="0 0 427 244" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" className="block h-full w-full" role="img" aria-label="Siloed team tools versus AI that works across the business">
        <defs>
          <clipPath id={`${uid}-frame`}>
            <rect width="427" height="244" rx="6" />
          </clipPath>
          <clipPath id={`${uid}-glowclip`}>
            <rect x="-16" y="-3" width="459.37" height="247" />
          </clipPath>
          {/* Ellipse 33's white drop shadow only shows outside the ellipse (showShadowBehindNode: false) */}
          <mask id={`${uid}-outside`} maskUnits="userSpaceOnUse" x="-100" y="-100" width="627" height="444">
            <rect x="-100" y="-100" width="627" height="444" fill="#fff" />
            <ellipse cx="214.225" cy="167.37" rx="160.345" ry="122.49" fill="#000" />
          </mask>
          <filter id={`${uid}-blur`} x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="9.72" />
          </filter>
          <linearGradient id={`${uid}-veil`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#fff" stopOpacity="0" />
            <stop offset="0.36" stopColor="#fff" stopOpacity="0.59" />
            <stop offset="0.69" stopColor="#fff" />
          </linearGradient>
          {BARS.map((b) => (
            <linearGradient key={b.id} id={`${uid}-${b.id}`} x1="0" y1="0" x2="0" y2="1">
              {b.stops.map(([o, c, a]) => (
                <stop key={o} offset={o} stopColor={c} stopOpacity={a} />
              ))}
            </linearGradient>
          ))}
          <mask id={`${uid}-draw`} maskUnits="userSpaceOnUse" x="0" y="0" width="427" height="244">
            <path data-draw d={CURVE_DRAW} stroke="#fff" strokeWidth="6" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" />
          </mask>
        </defs>

        <g clipPath={`url(#${uid}-frame)`}>
          <rect width="427" height="244" fill="#F9F7FA" />
          <g data-scene>
            {/* soft pink / orange glow (Figma "Frame 1707482562" at 43%, "Group 127" at 83%) */}
            <g data-glow>
              <g clipPath={`url(#${uid}-glowclip)`} opacity="0.43">
                <g opacity="0.83">
                  <ellipse cx="214.23" cy="171.415" rx="200.1" ry="152.855" fill={PINK} fillOpacity="0.27" opacity="0.79" />
                  <g opacity="0.69">
                    <g mask={`url(#${uid}-outside)`}>
                      <ellipse cx="214.225" cy="147.79" rx="174.067" ry="136.212" fill="#fff" fillOpacity="0.62" filter={`url(#${uid}-blur)`} />
                    </g>
                    <ellipse cx="214.225" cy="167.37" rx="160.345" ry="122.49" fill="#E74C22" fillOpacity="0.16" />
                  </g>
                </g>
              </g>
              {/* white veil fading the glow out towards the bottom ("Rectangle 245") */}
              <rect x="-80" y="86.52" width="549.54" height="156.17" fill={`url(#${uid}-veil)`} />
            </g>

            {/* the chart (bars, curve, labels, dots) is drawn ART_SCALE× about the card's centre; the glow and its
                white veil stay full size so they still reach the card edges */}
            <g transform={`translate(213.5 135) scale(${ART_SCALE}) translate(-213.5 -135)`}>
            {BARS.slice(0, 2).map((b) => (
              <rect key={b.id} data-bar={b.id} x={b.x} y={b.y} width={b.w} height={b.h} rx="5.09" fill={`url(#${uid}-${b.id})`} />
            ))}
            <path d={CURVE} mask={`url(#${uid}-draw)`} stroke="#690375" strokeWidth="0.7267" strokeDasharray="3.6334 3.6334" />
            {BARS.slice(2).map((b) => (
              <rect key={b.id} data-bar={b.id} x={b.x} y={b.y} width={b.w} height={b.h} rx="5.09" fill={`url(#${uid}-${b.id})`} />
            ))}
            <path data-base d="M112.83 181.63H308.43" stroke="#690375" strokeOpacity="0.15" strokeWidth="0.908" pathLength={1} strokeDasharray="1 1" />

            <text data-silos x="213" y="208.64" {...text}>
              Silos
            </text>
            <text data-work x="352.5" y="78.5" {...text}>
              Work
            </text>

            <circle data-pulse cx={WORK.cx} cy={WORK.cy} r="3.445" stroke={DOT} strokeWidth="0.6" />
            <circle data-dot-left cx={LEFT.cx} cy={LEFT.cy} r="3.445" fill={DOT} />
            <circle data-dot-work cx={WORK.cx} cy={WORK.cy} r="3.445" fill={DOT} />
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}
