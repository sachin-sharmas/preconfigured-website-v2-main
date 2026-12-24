'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { REPEAT_DELAY, fadeAt, playInView, rowDelay } from './loopInRow.js'

/**
 * IndustryWeb — the second "Built by experts…" card on the About page (Figma 3009:2368, 426×244), animated
 * with GSAP like the playbook cards (≈6.4s loop, playing only while on screen; the pink disc is the default frame and never fades, so the card is never blank). Geometry from the Figma SVG export:
 * a gradient factory node (212.57,44.81 r23) at the top of a soft pink disc (212,112 r72); a rounded
 * #72127D frame runs from x 84 up over y 43 and down to x 344 to three pills at y 160.5 ("Commercial",
 * "Service", "Operations", 102×26, white with a gradient outline); one straight #690375 spoke runs from the
 * factory down to "Service" through a ringed orange dot (the Figma diagonal spokes were removed). No caption.
 *
 *  0.20  the factory node pops
 *  0.50  the three pills pop in left to right
 *  1.10  the frame and spokes draw down from the factory, the dots pop as they pass
 *  3.00  cycles 1.4s apart: a pulse runs down each spoke from the factory to its pill
 *  5.90  everything but the disc fades out; the loop restarts at 6.2
 *
 * Props: className, loop (default true), period / delay (loop length and start offset, see loopInRow.js), seek (dev only: pause the timeline at this second), onComplete
 */
const BLUE = '#690375'
const ARC = '#72127D'
const DOT = '#E84C20'
const BRAND_STOPS = (
  <>
    <stop offset="0.05" stopColor="#690375" />
    <stop offset="0.6" stopColor="#CB429F" />
    <stop offset="1" stopColor="#E84C20" />
  </>
)
const FRAME = 'M84 174V96.94C84 43 84 43 149 43H279C344 43 344 43 344 96.94V174'
// spokes start at the factory node so they draw (and pulse) downward
// only the centre spoke: the diagonal ones to Commercial and Operations were removed (the frame still links them)
const SPOKES = ['M214.04 43.34 V162.34']
// a ringed orange dot on each of the three lines into the pills: the frame's left side, the centre spoke, the frame's right side
const DOTS = [
  [84, 127.84],
  [213.58, 127.84],
  [344, 127.84],
]
const PILLS = [
  ['Commercial', 33.5],
  ['Service', 162.5],
  ['Operations', 293.5],
]

export default function IndustryWeb({ className = '', loop = true, seek, period = 6.6, delay = 0, onComplete }) {
  const rootRef = useRef(null)
  const uid = useId().replace(/:/g, '')
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete
  const id = (name) => `${uid}-${name}`
  const url = (name) => `url(#${id(name)})`

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const content = q('[data-content]')
      const factory = q('[data-factory]')
      const pills = q('[data-pill]')
      const lines = q('[data-line]')
      const dots = q('[data-dot]')
      const travelers = q('[data-traveler]')

      const reset = () => {
        gsap.set(content, { opacity: 1 })
        gsap.set(factory, { svgOrigin: '212.57 44.81', scale: 0, opacity: 0 })
        pills.forEach((p) => gsap.set(p, { svgOrigin: p.dataset.origin, scale: 0.8, opacity: 0 }))
        gsap.set(lines, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        dots.forEach((d) => gsap.set(d, { svgOrigin: d.dataset.origin, scale: 0, opacity: 0 }))
        gsap.set(travelers, { attr: { 'stroke-dasharray': '0.15 1', 'stroke-dashoffset': 0.15 } })
      }
      reset()

      const tl = gsap.timeline({
        paused: true,
        repeat: loop ? -1 : 0,
        delay: seek == null ? rowDelay(delay) : 0,
        repeatDelay: REPEAT_DELAY,
        onRepeat: reset,
        onComplete: () => onCompleteRef.current?.(),
        defaults: { lazy: false },
      })

      // 1. factory, pills
      tl.to(factory, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.8)' }, 0.2)
      pills.forEach((p, i) => tl.to(p, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.6)' }, 0.5 + i * 0.15))

      // 2. frame + spokes draw, dots pop as the spokes pass them
      tl.to(lines, { attr: { 'stroke-dashoffset': 0 }, duration: 0.8, ease: 'power1.inOut', stagger: 0.1 }, 1.1)
      dots.forEach((d, i) => tl.to(d, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2)' }, 1.6 + i * 0.12))

      // 3. pulses run down the spokes
      ;[3.0, 4.4].forEach((T) => {
        travelers.forEach((t, i) => {
          tl.fromTo(t, { attr: { 'stroke-dashoffset': 0.15 } }, { attr: { 'stroke-dashoffset': -1 }, duration: 0.9, ease: 'power1.inOut', immediateRender: false }, T + i * 0.1)
        })
      })

      // 4. fade back to the default frame
      tl.to(content, { opacity: 0, duration: 0.4, ease: 'power1.in' }, fadeAt(period))

      if (seek != null) {
        tl.pause(seek, false)
        gsap.ticker.tick()
      }

      // runs only while the card is on screen, so the first loop starts from the default frame when it appears
      if (seek == null) return playInView(tl, root)
    }, root)

    return () => ctx.revert()
  }, [loop, seek, period, delay])

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg viewBox="0 0 426 244" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full max-sm:scale-[1.15]" role="img" aria-label="Industry expertise across commercial, service and operations">
        <defs>
          <linearGradient id={id('glow')} gradientUnits="userSpaceOnUse" x1="266.83" y1="59.23" x2="170.83" y2="167">
            <stop stopColor="#CF4995" stopOpacity="0.43" />
            <stop offset="0.366" stopColor="#CF4995" stopOpacity="0.25" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={id('soft')} x1="0" y1="0.5" x2="1" y2="0.5">
            <stop stopColor="#E84C20" />
            <stop offset="1" stopColor="#CB429F" />
          </linearGradient>
          <linearGradient id={id('node')} gradientUnits="userSpaceOnUse" x1="189.57" y1="38.65" x2="235.57" y2="50.98">{BRAND_STOPS}</linearGradient>
          <linearGradient id={id('icon')} gradientUnits="userSpaceOnUse" x1="186" y1="41.5" x2="235.78" y2="44.83">{BRAND_STOPS}</linearGradient>
          <linearGradient id={id('pill')} x1="0" y1="0.36" x2="0.53" y2="2.5">{BRAND_STOPS}</linearGradient>
          <filter id={id('shadow')} x="186.57" y="20.81" width="58" height="58" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feDropShadow dx="3" dy="5" stdDeviation="3" floodColor="#81137F" floodOpacity="0.1" />
          </filter>
        </defs>

        {/* soft pink disc, always visible */}
        <circle cx="212.04" cy="112.21" r="72" fill={url('glow')} />

        <g data-content>
          {/* frame + spokes (drawn top-down) */}
          <path data-line d={FRAME} stroke={ARC} strokeWidth="1.19" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
          {SPOKES.map((d) => (
            <path key={d} data-line d={d} stroke={BLUE} strokeWidth="1.19" pathLength={1} />
          ))}
          {SPOKES.map((d) => (
            <path key={`t${d}`} data-traveler d={d} stroke={url('node')} strokeWidth="2.4" strokeLinecap="round" pathLength={1} />
          ))}

          {/* ringed dots on the spokes */}
          {DOTS.map(([cx, cy]) => (
            <g key={cx} data-dot data-origin={`${cx} ${cy}`}>
              <circle cx={cx} cy={cy} r="8.49" fill="#F7F7F7" />
              <circle cx={cx} cy={cy} r="8.49" stroke={url('soft')} strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="2.5 1.55" />
              <circle cx={cx} cy={cy} r="4.57" fill={DOT} />
            </g>
          ))}

          {/* factory node */}
          <g data-factory>
            <circle cx="212.57" cy="44.81" r="23" fill={url('node')} filter={url('shadow')} />
            <path d="M200.57 38.06V54.81H224.57V33.81H216.57V41.15L208.57 35.37V42.37L200.57 38.06Z" fill="#fff" />
            <path
              d="M204.84 50.5H207.5M211.77 50.5H214.44M218.7 50.5H221.37M204.3 46.2H206.97M211.24 46.2H213.9M200.57 54.81V38.06L208.57 42.37V35.37L216.57 41.15V33.81H224.57V54.81H200.57Z"
              stroke={url('icon')}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* pills */}
          {PILLS.map(([label, x]) => (
            <g key={label} data-pill data-origin={`${x + 51} 173.5`}>
              <rect x={x} y="160.5" width="102" height="26" rx="13" fill="#fff" stroke={url('pill')} />
              <text x={x + 51} y="177" textAnchor="middle" fontSize="10" fontWeight="400" fill="#0F172A" fontFamily="var(--font-sans)">
                {label}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
