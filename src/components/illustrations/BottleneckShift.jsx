'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * BottleneckShift — the About "Why we started Preconfigured" illustration (520×360), drawn in the style of the
 * "Built by experts…" cards: soft orange / pink discs, a gradient factory node, white pills with a gradient
 * outline, ringed orange dots on dashed connectors, Plus Jakarta Sans labels. It tells the founders' story:
 * production rises on the factory floor, the bottleneck moves to commercial operations (an OE quote
 * ping-pongs between ERP, CRM and MES and takes weeks), then AI connects the systems and the quote is same day.
 *
 *  0.00  the two discs swell in, the factory node pops
 *  0.40  the production bars rise one after another, "Production" fades in
 *  1.30  the connector to the systems draws, its dot pops; ERP, CRM and MES pop in
 *  1.90  the triangle between the systems draws, the quote card pops ("3 weeks", orange)
 *  2.50  the quote ping-pongs around the triangle twice (slow)
 *  4.60  the AI node pops in the middle, the triangle fades back and spokes draw from AI to each system
 *  5.10  pulses run out along the spokes, the quote turns to "Same day"
 *  7.20  everything fades out; the loop restarts at 7.5
 *
 * The loop starts the first time the artwork scrolls into view. With reduced motion the finished frame is shown.
 * Props: className, loop (default true), seek (dev only: pause the timeline at this second)
 */
const PURPLE = '#690375'
const CORAL = '#E84C20'
const INK = '#0F172A'
const BRAND_STOPS = (
  <>
    <stop offset="0.05" stopColor="#690375" />
    <stop offset="0.6" stopColor="#CB429F" />
    <stop offset="1" stopColor="#E84C20" />
  </>
)
const FADE_OUT = 7.2
const DONE = 6.6 // the finished frame (reduced motion)

// factory side
const FACTORY = { cx: 130, cy: 100 }
const BAR_BASE = 238
const BARS = [
  { x: 84, h: 28 },
  { x: 108, h: 44 },
  { x: 132, h: 60 },
  { x: 156, h: 80 },
]
// commercial systems (pill centres)
const PILLS = [
  { label: 'ERP', cx: 390, cy: 92 },
  { label: 'CRM', cx: 334, cy: 196 },
  { label: 'MES', cx: 446, cy: 196 },
]
const PILL_W = 72
const PILL_H = 28
const AI = { cx: 390, cy: 160 }
// ERP → CRM → MES → ERP, between the pill edges
const TRIANGLE = 'M378 106 L346 182 M370 196 H410 M434 182 L402 106'
const PINGPONG = 'M378 106 L346 182 L370 196 H410 L434 182 L402 106 Z'
const SPOKES = [`M${AI.cx} ${AI.cy - 22} V106`, `M${AI.cx - 18} ${AI.cy + 13} L352 182`, `M${AI.cx + 18} ${AI.cy + 13} L428 182`]
// factory → systems, systems → quote
const LINKS = ['M196 150 H300', 'M390 210 V295 H340']
const QUOTE = { x: 190, y: 266, w: 150, h: 58 }

export default function BottleneckShift({ className = '', loop = true, seek }) {
  const rootRef = useRef(null)
  const uid = useId().replace(/:/g, '')
  const id = (name) => `${uid}-${name}`
  const url = (name) => `url(#${id(name)})`

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)
    let io

    const ctx = gsap.context(() => {
      const scene = q('[data-scene]')
      const discs = q('[data-disc]')
      const factory = q('[data-factory]')
      const bars = q('[data-bar]')
      const prodLabel = q('[data-prod]')
      const links = q('[data-link]')
      const dots = q('[data-dot]')
      const pills = q('[data-pill]')
      const triangle = q('[data-triangle]')
      const triangleLine = q('[data-triangle-line]')
      const pingpong = q('[data-pingpong]')
      const quote = q('[data-quote]')
      const slow = q('[data-slow]')
      const fast = q('[data-fast]')
      const ai = q('[data-ai]')
      const spokes = q('[data-spoke]')
      const pulses = q('[data-pulse]')

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        discs.forEach((d) => gsap.set(d, { svgOrigin: d.dataset.origin, scale: 0.75, opacity: 0 }))
        gsap.set(factory, { svgOrigin: `${FACTORY.cx} ${FACTORY.cy}`, scale: 0, opacity: 0 })
        bars.forEach((b) => gsap.set(b, { svgOrigin: b.dataset.origin, scaleY: 0 }))
        gsap.set(prodLabel, { opacity: 0 })
        gsap.set(links, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        dots.forEach((d) => gsap.set(d, { svgOrigin: d.dataset.origin, scale: 0, opacity: 0 }))
        pills.forEach((p) => gsap.set(p, { svgOrigin: p.dataset.origin, scale: 0.8, opacity: 0 }))
        gsap.set(triangle, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        gsap.set(triangleLine, { opacity: 1 })
        gsap.set(pingpong, { opacity: 0, attr: { 'stroke-dasharray': '0.06 1', 'stroke-dashoffset': 0.06 } })
        gsap.set(quote, { svgOrigin: `${QUOTE.x + QUOTE.w / 2} ${QUOTE.y + QUOTE.h / 2}`, scale: 0.8, opacity: 0 })
        gsap.set(slow, { opacity: 1 })
        gsap.set(fast, { opacity: 0 })
        gsap.set(ai, { svgOrigin: `${AI.cx} ${AI.cy}`, scale: 0, opacity: 0 })
        gsap.set(spokes, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        gsap.set(pulses, { attr: { 'stroke-dasharray': '0.3 1', 'stroke-dashoffset': 0.3 } })
      }
      reset()

      const tl = gsap.timeline({ paused: true, repeat: loop ? -1 : 0, repeatDelay: 0.3, onRepeat: reset, defaults: { lazy: false } })

      // 1. discs, factory, production rising
      tl.to(discs, { scale: 1, opacity: 1, duration: 0.9, ease: 'power2.out', stagger: 0.15 }, 0)
      tl.to(factory, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.8)' }, 0.15)
      tl.to(bars, { scaleY: 1, duration: 0.5, ease: 'power2.out', stagger: 0.15 }, 0.4)
      tl.to(prodLabel, { opacity: 1, duration: 0.3 }, 0.9)

      // 2. connector to the systems, the systems, the triangle, the quote
      tl.to(links[0], { attr: { 'stroke-dashoffset': 0 }, duration: 0.5, ease: 'power1.inOut' }, 1.3)
      tl.to(dots[0], { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2)' }, 1.45)
      pills.forEach((p, i) => tl.to(p, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.6)' }, 1.5 + i * 0.12))
      tl.to(triangle, { attr: { 'stroke-dashoffset': 0 }, duration: 0.6, ease: 'power1.inOut' }, 1.9)
      tl.to(links[1], { attr: { 'stroke-dashoffset': 0 }, duration: 0.5, ease: 'power1.inOut' }, 2.0)
      tl.to(dots[1], { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2)' }, 2.2)
      tl.to(quote, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.6)' }, 2.3)

      // 3. the quote ping-pongs between the systems, slowly
      tl.to(pingpong, { opacity: 1, duration: 0.2 }, 2.5)
      tl.fromTo(pingpong, { attr: { 'stroke-dashoffset': 0.06 } }, { attr: { 'stroke-dashoffset': -1.94 }, duration: 2.0, ease: 'none', immediateRender: false }, 2.5)
      tl.to(pingpong, { opacity: 0, duration: 0.2 }, 4.4)

      // 4. AI connects the systems
      tl.to(ai, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.8)' }, 4.6)
      tl.to(triangleLine, { opacity: 0.25, duration: 0.4 }, 4.7)
      tl.to(spokes, { attr: { 'stroke-dashoffset': 0 }, duration: 0.35, ease: 'power1.out', stagger: 0.08 }, 4.8)
      ;[5.1, 5.9].forEach((T) => {
        pulses.forEach((p, i) => {
          tl.fromTo(p, { attr: { 'stroke-dashoffset': 0.3 } }, { attr: { 'stroke-dashoffset': -1 }, duration: 0.4, ease: 'power1.inOut', immediateRender: false }, T + i * 0.06)
        })
      })
      tl.to(slow, { opacity: 0, duration: 0.25 }, 5.2)
      tl.to(fast, { opacity: 1, duration: 0.3 }, 5.4)

      // 5. fade out
      tl.to(scene, { opacity: 0, duration: 0.3, ease: 'power1.in' }, FADE_OUT)

      if (seek != null) {
        tl.pause(seek, false)
        gsap.ticker.tick()
        return
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        tl.pause(DONE, false)
        return
      }

      // start the loop the first time the artwork is on screen
      io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          tl.play()
          io.disconnect()
        },
        { threshold: 0.3 },
      )
      io.observe(root)

      const onVisibility = () => {
        if (document.hidden) tl.pause()
        else if (tl.time() > 0) tl.play()
      }
      document.addEventListener('visibilitychange', onVisibility)
      return () => document.removeEventListener('visibilitychange', onVisibility)
    }, root)

    return () => {
      io?.disconnect()
      ctx.revert()
    }
  }, [loop, seek])

  const dot = (cx, cy) => (
    <g data-dot data-origin={`${cx} ${cy}`}>
      <circle cx={cx} cy={cy} r="8.5" fill="#F7F7F7" />
      <circle cx={cx} cy={cy} r="8.5" stroke={url('soft')} strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="2.5 1.55" />
      <circle cx={cx} cy={cy} r="4.6" fill={CORAL} />
    </g>
  )

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 520 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        role="img"
        aria-label="Production rises on the factory floor, the bottleneck moves to commercial operations, and AI connects ERP, CRM and MES so a quote takes a day instead of weeks"
      >
        <defs>
          <linearGradient id={id('discL')} gradientUnits="userSpaceOnUse" x1="40" y1="90" x2="220" y2="200">
            <stop offset="0.061" stopColor="#F04C2E" stopOpacity="0.65" />
            <stop offset="0.283" stopColor="#F04C2E" stopOpacity="0.34" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.19" />
          </linearGradient>
          <linearGradient id={id('discR')} gradientUnits="userSpaceOnUse" x1="480" y1="110" x2="300" y2="200">
            <stop stopColor="#CF4995" stopOpacity="0.43" />
            <stop offset="0.366" stopColor="#CF4995" stopOpacity="0.25" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={id('soft')} x1="0" y1="0.5" x2="1" y2="0.5">
            <stop stopColor="#E84C20" />
            <stop offset="1" stopColor="#CB429F" />
          </linearGradient>
          <linearGradient id={id('line')} gradientUnits="userSpaceOnUse" x1="196" y1="0" x2="390" y2="0">
            <stop stopColor="#E84C20" />
            <stop offset="1" stopColor="#CB429F" />
          </linearGradient>
          <linearGradient id={id('brand')} x1="0" y1="0.37" x2="1" y2="0.63">{BRAND_STOPS}</linearGradient>
          <linearGradient id={id('node')} gradientUnits="userSpaceOnUse" x1="104" y1="93" x2="156" y2="107">{BRAND_STOPS}</linearGradient>
          <linearGradient id={id('ainode')} gradientUnits="userSpaceOnUse" x1="368" y1="154" x2="412" y2="166">{BRAND_STOPS}</linearGradient>
          <linearGradient id={id('icon')} gradientUnits="userSpaceOnUse" x1="104" y1="0" x2="156" y2="0">{BRAND_STOPS}</linearGradient>
          <linearGradient id={id('bar')} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#E84C20" stopOpacity="0.75" />
            <stop offset="1" stopColor="#CB429F" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id={id('barTop')} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#690375" />
            <stop offset="1" stopColor="#CB429F" stopOpacity="0.15" />
          </linearGradient>
          <filter id={id('shadow')} x="80" y="50" width="110" height="110" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feDropShadow dx="3" dy="5" stdDeviation="3" floodColor="#81137F" floodOpacity="0.1" />
          </filter>
          <filter id={id('aishadow')} x="340" y="110" width="110" height="110" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feDropShadow dx="3" dy="5" stdDeviation="3" floodColor="#81137F" floodOpacity="0.1" />
          </filter>
          {LINKS.map((d, i) => (
            <mask key={d} id={id(`l${i}`)} maskUnits="userSpaceOnUse" x="0" y="0" width="520" height="360">
              <path data-link d={d} stroke="#fff" strokeWidth="6" fill="none" pathLength={1} />
            </mask>
          ))}
          <mask id={id('tri')} maskUnits="userSpaceOnUse" x="0" y="0" width="520" height="360">
            <path data-triangle d={PINGPONG} stroke="#fff" strokeWidth="6" fill="none" pathLength={1} />
          </mask>
        </defs>

        <g data-scene>
          {/* soft discs: orange behind the factory, pink behind the systems */}
          <circle data-disc data-origin="130 160" cx="130" cy="160" r="98" fill={url('discL')} opacity="0.45" />
          <circle data-disc data-origin="390 152" cx="390" cy="152" r="98" fill={url('discR')} opacity="0.6" />

          {/* production bars, rising */}
          <path d={`M72 ${BAR_BASE + 0.5} H188`} stroke={PURPLE} strokeOpacity="0.15" strokeWidth="1" />
          {BARS.map((b, i) => (
            <rect
              key={b.x}
              data-bar
              data-origin={`${b.x + 8} ${BAR_BASE}`}
              x={b.x}
              y={BAR_BASE - b.h}
              width="16"
              height={b.h}
              rx="4"
              fill={url(i === BARS.length - 1 ? 'barTop' : 'bar')}
            />
          ))}
          <text data-prod x="130" y="262" textAnchor="middle" fontSize="12" fontWeight="500" fill={INK} fontFamily="var(--font-sans)">
            Production ↑
          </text>

          {/* factory node */}
          <g data-factory>
            <circle cx={FACTORY.cx} cy={FACTORY.cy} r="26" fill={url('node')} filter={url('shadow')} />
            <g transform="translate(-82.57 55.19)">
              <path d="M200.57 38.06V54.81H224.57V33.81H216.57V41.15L208.57 35.37V42.37L200.57 38.06Z" fill="#fff" />
              <path
                d="M204.84 50.5H207.5M211.77 50.5H214.44M218.7 50.5H221.37M204.3 46.2H206.97M211.24 46.2H213.9M200.57 54.81V38.06L208.57 42.37V35.37L216.57 41.15V33.81H224.57V54.81H200.57Z"
                stroke={url('icon')}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>

          {/* dashed connectors (revealed through drawing masks) */}
          {LINKS.map((d, i) => (
            <path key={d} d={d} mask={url(`l${i}`)} stroke={url('line')} strokeOpacity="0.6" strokeWidth="0.8" strokeDasharray="3 4" />
          ))}

          {/* the systems triangle: dashed, drawn in, faded back once AI arrives */}
          <g data-triangle-line mask={url('tri')}>
            <path d={TRIANGLE} stroke={PURPLE} strokeOpacity="0.55" strokeWidth="0.9" strokeDasharray="3 3.5" />
          </g>
          {/* the quote ping-ponging around the triangle */}
          <path data-pingpong d={PINGPONG} stroke={CORAL} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />

          {/* AI spokes + pulses */}
          {SPOKES.map((d) => (
            <path key={d} data-spoke d={d} stroke={PURPLE} strokeWidth="1.2" pathLength={1} />
          ))}
          {SPOKES.map((d) => (
            <path key={`p${d}`} data-pulse d={d} stroke={url('brand')} strokeWidth="2.6" strokeLinecap="round" pathLength={1} />
          ))}

          {dot(248, 150)}
          {dot(390, 252)}

          {/* systems */}
          {PILLS.map((p) => (
            <g key={p.label} data-pill data-origin={`${p.cx} ${p.cy}`}>
              <rect x={p.cx - PILL_W / 2} y={p.cy - PILL_H / 2} width={PILL_W} height={PILL_H} rx={PILL_H / 2} fill="#fff" stroke={url('brand')} />
              <text x={p.cx} y={p.cy + 4.5} textAnchor="middle" fontSize="13" fontWeight="500" fill={INK} fontFamily="var(--font-sans)">
                {p.label}
              </text>
            </g>
          ))}

          {/* AI node */}
          <g data-ai>
            <circle cx={AI.cx} cy={AI.cy} r="22" fill={url('ainode')} filter={url('aishadow')} />
            <text x={AI.cx} y={AI.cy + 5} textAnchor="middle" fontSize="15" fontWeight="600" fill="#fff" fontFamily="var(--font-sans)">
              AI
            </text>
          </g>

          {/* the OE quote */}
          <g data-quote>
            <rect x={QUOTE.x} y={QUOTE.y} width={QUOTE.w} height={QUOTE.h} rx="6" fill="#fff" stroke={url('brand')} />
            {/* document icon */}
            <g transform={`translate(${QUOTE.x + 14} ${QUOTE.y + 15})`} stroke={url('brand')} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 1.5h11l6 6V27H2z" />
              <path d="M13 1.5v6h6M6 14h9M6 19h9" />
            </g>
            <text x={QUOTE.x + 46} y={QUOTE.y + 25} fontSize="13" fontWeight="500" fill={INK} fontFamily="var(--font-sans)">
              OE quote
            </text>
            <text data-slow x={QUOTE.x + 46} y={QUOTE.y + 43} fontSize="12" fontWeight="600" fill={CORAL} fontFamily="var(--font-sans)">
              3 weeks
            </text>
            <text data-fast x={QUOTE.x + 46} y={QUOTE.y + 43} fontSize="12" fontWeight="600" fill={PURPLE} fontFamily="var(--font-sans)">
              Same day ✓
            </text>
          </g>
        </g>
      </svg>
    </div>
  )
}
