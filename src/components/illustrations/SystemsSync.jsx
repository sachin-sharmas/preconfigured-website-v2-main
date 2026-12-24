'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { REPEAT_DELAY, fadeAt, playInView, rowDelay } from './loopInRow.js'
import salesforceLogo from '@/assets/figma-about/logo-salesforce.png'
import sapLogo from '@/assets/figma-about/logo-sap.png'

/**
 * SystemsSync — the third "Built by experts…" card on the About page (Figma 3009:2433, 419×244, centred in the
 * 426-wide card box by the viewBox offset), animated with GSAP like the other cards (≈6.4s loop, playing only while on
 * screen; the two discs with their dashed circles are the default frame and never fade, so the card is never blank). Geometry from the Figma SVG export: two soft discs (137.98,103 r75.6 orange; 281.2,103 r75.6 pink)
 * with dashed inner circles (r60), the Salesforce logo (80,82 60×42) and the SAP logo (277,86.5 66×32; both ≈1.4× the
 * Figma size), a white
 * sync node with a gradient outline and gradient two-arrow icon (209.5,102.5 r23.5), and a dashed connector at
 * y 103 between ringed orange dots at x 149 and 266. Caption "Systems Connected. Work Aligned."
 *
 *  0.40  the Salesforce logo, the sync node and the SAP logo pop in
 *  1.50  the connector draws in from both logos, the dots pop
 *  3.00  cycles 1.5s apart: a pulse runs from each logo to the sync node, the icon turns a half turn
 *  5.90  everything but the discs fades out; the loop restarts at 6.2
 *
 * Props: className, loop (default true), period / delay (loop length and start offset, see loopInRow.js), seek (dev only: pause the timeline at this second), onComplete
 */
const CORAL = '#E84C20'
const BRAND_STOPS = (
  <>
    <stop offset="0.05" stopColor="#690375" />
    <stop offset="0.6" stopColor="#CB429F" />
    <stop offset="1" stopColor="#E84C20" />
  </>
)
const SOFT_STOPS = (
  <>
    <stop stopColor="#E84C20" />
    <stop offset="1" stopColor="#CB429F" />
  </>
)
// the connector, drawn from each logo in towards the sync node
const LINKS = ['M149 103 H209.5', 'M266 103 H209.5']

export default function SystemsSync({ className = '', loop = true, seek, period = 6.6, delay = 0, onComplete }) {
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
      const nodes = q('[data-node]')
      const links = q('[data-link]')
      const dots = q('[data-dot]')
      const travelers = q('[data-traveler]')
      const icon = q('[data-icon]')[0]

      const reset = () => {
        gsap.set(content, { opacity: 1 })
        nodes.forEach((n) => gsap.set(n, { svgOrigin: n.dataset.origin, scale: 0, opacity: 0 }))
        gsap.set(links, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        dots.forEach((d) => gsap.set(d, { svgOrigin: d.dataset.origin, scale: 0, opacity: 0 }))
        gsap.set(travelers, { attr: { 'stroke-dasharray': '0.3 1', 'stroke-dashoffset': 0.3 } })
        gsap.set(icon, { svgOrigin: '209.93 102.51', rotation: 0 })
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

      // 1. Salesforce, sync node, SAP
      nodes.forEach((n, i) => tl.to(n, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.6)' }, 0.4 + i * 0.15))

      // 2. connector + dots
      tl.to(dots, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2)', stagger: 0.1 }, 1.5)
      tl.to(links, { attr: { 'stroke-dashoffset': 0 }, duration: 0.45, ease: 'power1.inOut' }, 1.6)

      // 3. sync cycles
      ;[3.0, 4.5].forEach((T) => {
        travelers.forEach((t) => {
          tl.fromTo(t, { attr: { 'stroke-dashoffset': 0.3 } }, { attr: { 'stroke-dashoffset': -1 }, duration: 0.45, ease: 'power1.inOut', immediateRender: false }, T)
        })
        tl.to(icon, { rotation: '+=180', duration: 0.7, ease: 'power1.inOut' }, T + 0.35)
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

  const dot = (cx) => (
    <g data-dot data-origin={`${cx} 103`}>
      <circle cx={cx} cy="103" r="7" fill="#F7F7F7" />
      <circle cx={cx} cy="103" r="7" stroke={url('soft')} strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="2.05 1.25" />
      <circle cx={cx - 0.23} cy="102.77" r="3.77" fill={CORAL} />
    </g>
  )

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg viewBox="-3.5 0 426 244" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" role="img" aria-label="Salesforce and SAP, connected. Systems connected. Work aligned.">
        <defs>
          <linearGradient id={id('orange')} gradientUnits="userSpaceOnUse" x1="51.22" y1="87.03" x2="211.42" y2="131.74">
            <stop offset="0.061" stopColor="#F04C2E" stopOpacity="0.65" />
            <stop offset="0.283" stopColor="#F04C2E" stopOpacity="0.34" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.19" />
          </linearGradient>
          <linearGradient id={id('pink')} gradientUnits="userSpaceOnUse" x1="361.27" y1="104.32" x2="209.89" y2="113.07">
            <stop stopColor="#CF4995" stopOpacity="0.43" />
            <stop offset="0.366" stopColor="#CF4995" stopOpacity="0.25" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={id('soft')} x1="0" y1="0.5" x2="1" y2="0.5">{SOFT_STOPS}</linearGradient>
          {/* horizontal paths have a zero-height box, so their gradient must be in user space */}
          <linearGradient id={id('line')} gradientUnits="userSpaceOnUse" x1="149" y1="0" x2="266" y2="0">{SOFT_STOPS}</linearGradient>
          <linearGradient id={id('node')} gradientUnits="userSpaceOnUse" x1="186.5" y1="96.34" x2="232.5" y2="108.66">{BRAND_STOPS}</linearGradient>
          <linearGradient id={id('icon')} gradientUnits="userSpaceOnUse" x1="202.4" y1="100.92" x2="217.95" y2="112.54">{BRAND_STOPS}</linearGradient>
          <filter id={id('shadow')} x="182.5" y="77.5" width="60" height="60" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feDropShadow dx="3" dy="5" stdDeviation="3" floodColor="#81137F" floodOpacity="0.1" />
          </filter>
          {LINKS.map((d, i) => (
            <mask key={d} id={id(`l${i}`)} maskUnits="userSpaceOnUse" x="-10" y="0" width="440" height="244">
              <path data-link d={d} stroke="#fff" strokeWidth="6" fill="none" pathLength={1} />
            </mask>
          ))}
        </defs>

        {/* the two soft discs and their dashed inner circles, always visible */}
        <g>
          <circle cx="137.98" cy="103" r="75.64" fill={url('orange')} />
          <circle cx="281.2" cy="102.98" r="75.64" fill={url('pink')} />
          <circle cx="138.36" cy="103.04" r="60.04" stroke={url('soft')} strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="2.3 3.2" />
          <circle cx="280.81" cy="103.04" r="60.04" stroke={url('soft')} strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="2.3 3.2" />
        </g>

        <g data-content>
          {/* dashed connector (revealed through drawing masks) + travelling pulses */}
          {LINKS.map((d, i) => (
            <path key={d} d={d} mask={url(`l${i}`)} stroke={url('line')} strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="2.83 4.05" />
          ))}
          {LINKS.map((d) => (
            <path key={`t${d}`} data-traveler d={d} stroke={url('line')} strokeWidth="1.8" strokeLinecap="round" pathLength={1} />
          ))}

          {dot(149)}
          {dot(266)}

          {/* Salesforce logo */}
          <g data-node data-origin="110 103">
            <image href={salesforceLogo.src} x="80" y="82" width="60" height="42" preserveAspectRatio="xMidYMid meet" />
          </g>

          {/* sync node */}
          <g data-node data-origin="209.5 102.5">
            <circle cx="209.5" cy="102.5" r="23.5" fill="#fff" stroke={url('node')} filter={url('shadow')} />
            <path
              data-icon
              d="M212.54 99.16L216.46 96.29L212.54 93.42M216.46 96.29H204.71V102.03M207.32 105.86L203.4 108.73L207.32 111.6M203.4 108.73H215.16V102.99"
              stroke={url('icon')}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* SAP logo */}
          <g data-node data-origin="310 102.5">
            <image href={sapLogo.src} x="277" y="86.5" width="66" height="32" preserveAspectRatio="xMidYMid meet" />
          </g>
        </g>

        {/* caption stays put (static) */}
        <text x="210.5" y="215.5" textAnchor="middle" fontSize="14" fontWeight="400" fill="#000000" fontFamily="var(--font-sans)">
          Systems Connected. Work Aligned.
        </text>
      </svg>
    </div>
  )
}
