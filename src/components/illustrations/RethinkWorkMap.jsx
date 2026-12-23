'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

// "AI changes how work gets done" card (Figma 3191:1063, 427×244). Two panels: the old way (team -> a
// square-routed dashed process -> stack, left) and the rethought way (team -> one free curve -> stack,
// right), "Rethink the work" underneath. Loop ≈7.7s:
//  0.1  glow and panels fade in, the left team node pops
//  0.9  the rigid route draws segment by segment, its waypoints pop as it passes, the stack joins
//  3.4  right nodes pop, the free curve flows in, its dot pops, the caption appears
//  6.4  finished frame (= Figma) holds; 7.0 fade out, restart
// Props: className, loop (default true), seek (pause the timeline at this second)

const INK = '#690375'
const ORANGE = '#E84C20'
// Figma's dashes, adjusted per segment so every corner is solid (exported as-is)
const DASHES =
  'M55.58 122.56H56.82M106.14 156.98H104.93M59.31 122.56H61.8M64.29 122.56H66.78M69.26 122.56H71.75M74.24 122.56H75.48C75.92 122.56 76.34 122.47 76.72 122.31M78.46 120.56C78.62 120.18 78.71 119.77 78.71 119.33V117.88M78.71 114.97V112.07M78.71 109.16V106.26M78.71 103.36V100.45M78.71 97.55V94.64M78.71 91.74V90.28C78.71 89.85 78.8 89.43 78.95 89.05M80.7 87.3C81.08 87.14 81.5 87.06 81.94 87.06H83.3M86.02 87.06H88.74M91.47 87.06H94.19M96.91 87.06H99.64M102.36 87.06H105.08M107.8 87.06H110.53M113.25 87.06H115.97M118.7 87.06H121.42M124.14 87.06H125.5C125.94 87.06 126.36 87.14 126.74 87.3M128.49 89.05C128.64 89.43 128.73 89.85 128.73 90.28V91.45M128.73 93.78V96.11M128.73 98.44V100.77M128.73 103.1V104.27C128.73 104.71 128.82 105.12 128.98 105.5M130.72 107.25C131.1 107.41 131.52 107.5 131.96 107.5H133.19M135.67 107.5H138.14M140.62 107.5H143.09M145.57 107.5H148.04M150.51 107.5H152.99M155.46 107.5H156.7C157.14 107.5 157.55 107.58 157.93 107.74M159.68 109.49C159.84 109.87 159.93 110.29 159.93 110.72V112M159.93 114.56V117.11M159.93 119.67V122.22M159.93 124.78V127.33M159.93 129.89V132.44M159.93 134.99V137.55M159.93 140.1V141.38C159.93 141.82 159.84 142.24 159.68 142.62M157.93 144.36C157.55 144.52 157.14 144.61 156.7 144.61H155.4M152.8 144.61H150.2M147.6 144.61H145M142.4 144.61H141.1C140.66 144.61 140.25 144.52 139.87 144.36M138.12 142.62C137.96 142.24 137.87 141.82 137.87 141.38V139.84M137.87 136.74V133.65M137.87 130.56V129.01C137.87 128.57 137.79 128.16 137.63 127.78M135.88 126.03C135.5 125.87 135.08 125.78 134.65 125.78H133.26M130.48 125.78H127.7M124.92 125.78H122.14M119.36 125.78H116.58M113.8 125.78H111.03M108.25 125.78H105.47M102.69 125.78H101.3C100.86 125.78 100.44 125.87 100.06 126.03M98.32 127.78C98.16 128.16 98.07 128.57 98.07 129.01V130.29M98.07 132.84V135.4M98.07 137.95V139.23C98.07 139.67 97.98 140.09 97.83 140.47M96.08 142.21C95.7 142.37 95.28 142.46 94.84 142.46H93.23M90 142.46H86.78M83.55 142.46H81.94C81.5 142.46 81.08 142.54 80.7 142.7M78.95 144.45C78.8 144.83 78.71 145.25 78.71 145.68V146.69M78.71 148.71V150.73M78.71 152.74V153.75C78.71 154.19 78.8 154.61 78.95 154.99M80.7 156.73C81.08 156.89 81.5 156.98 81.94 156.98H83.15M85.57 156.98H87.99M90.41 156.98H92.83M95.25 156.98H97.67M100.09 156.98H102.51'
// the same route as one solid line (Figma Vector 31, corner radius 3.23): reveals the dashes
const ROUTE_PTS = [
  [55.59, 122.56], [78.72, 122.56], [78.72, 87.06], [128.74, 87.06], [128.74, 107.5], [159.93, 107.5], [159.93, 144.61],
  [137.88, 144.61], [137.88, 125.79], [98.08, 125.79], [98.08, 142.46], [78.72, 142.46], [78.72, 156.98], [106.15, 156.98],
]
const R = 3.23
const ROUTE = ROUTE_PTS.map(([x, y], i) => {
  if (i === 0) return `M${x} ${y}`
  if (i === ROUTE_PTS.length - 1) return `L${x} ${y}`
  const [px, py] = ROUTE_PTS[i - 1]
  const [nx, ny] = ROUTE_PTS[i + 1]
  const a = [Math.sign(px - x) * R, Math.sign(py - y) * R]
  const b = [Math.sign(nx - x) * R, Math.sign(ny - y) * R]
  return `L${x + a[0]} ${y + a[1]} Q${x} ${y} ${x + b[0]} ${y + b[1]}`
}).join(' ')
const SEG = ROUTE_PTS.slice(1).map(([x, y], i) => Math.abs(x - ROUTE_PTS[i][0]) + Math.abs(y - ROUTE_PTS[i][1]))
const CUM = SEG.reduce((acc, l) => [...acc, acc[acc.length - 1] + l], [0])
const TOTAL = CUM[CUM.length - 1]
// distance along the route of a point lying on it
const along = ([x, y]) => {
  for (let i = 0; i < SEG.length; i++) {
    const [ax, ay] = ROUTE_PTS[i]
    const [bx, by] = ROUTE_PTS[i + 1]
    const onH = ay === by && Math.abs(y - ay) < 1 && x >= Math.min(ax, bx) - 1 && x <= Math.max(ax, bx) + 1
    const onV = ax === bx && Math.abs(x - ax) < 1 && y >= Math.min(ay, by) - 1 && y <= Math.max(ay, by) + 1
    if (onH || onV) return CUM[i] + Math.abs(x - ax) + Math.abs(y - ay)
  }
  return TOTAL
}
const CURVE =
  'M258.18 121.1C260.35 122.97 266.92 126.46 275.92 125.42C287.17 124.12 294.92 118.07 306.63 118.07C309.94 118.07 314.03 118.96 317.95 120.12C327.62 122.97 337.36 127.37 347.24 125.39C351.94 124.45 356.71 122.36 359.84 118.07'
const RINGS = [
  [88.97, 87.09],
  [151.35, 107.53],
  [105.1, 157.01],
]
const DOTS = [
  [115.86, 87.09],
  [136.29, 125.82],
  [81.43, 141.95],
]
const CONNECT = [159.93, 120.93]
// nodes are drawn at the right panel's coordinates and shifted into the left panel
const LEFT_TEAM = 'translate(-198.3 -0.36)'
const LEFT_STACK = 'translate(-185.4 -1.43)'
const DRAW_START = 0.9
const SPEED = 190
const STEP_GAP = 0.04

export default function RethinkWorkMap({ className = '', loop = true, seek }) {
  const rootRef = useRef(null)
  const uid = useId().replace(/:/g, '')
  const id = (n) => `${uid}-${n}`
  const url = (n) => `url(#${id(n)})`

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (seek == null && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const scene = q('[data-scene]')
      const glow = q('[data-glow]')
      const panels = q('[data-panel]')
      const pops = q('[data-pop]')
      const reveal = q('[data-reveal]')[0]
      const curve = q('[data-curve]')[0]
      const caption = q('[data-caption]')
      const byKey = (k) => pops.filter((p) => p.dataset.pop === k)
      const L = reveal.getTotalLength()
      const scale = L / TOTAL

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        gsap.set(glow, { svgOrigin: '213.5 122', scale: 0.9, opacity: 0 })
        panels.forEach((p) => gsap.set(p, { svgOrigin: p.dataset.origin, scale: 0.97, opacity: 0 }))
        pops.forEach((p) => gsap.set(p, { svgOrigin: p.dataset.origin, scale: 0, opacity: 0 }))
        gsap.set(reveal, { attr: { 'stroke-dasharray': `${L} ${L}`, 'stroke-dashoffset': L } })
        gsap.set(curve, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        gsap.set(caption, { opacity: 0, y: 4 })
      }
      reset()

      const tl = gsap.timeline({ repeat: loop ? -1 : 0, repeatDelay: 0.3, onRepeat: reset, defaults: { lazy: false } })
      const pop = (els, t, ease = 'back.out(1.7)', duration = 0.4) => tl.to(els, { scale: 1, opacity: 1, duration, ease }, t)

      // 1. glow, panels, the team on the left
      tl.to(glow, { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' }, 0.1)
      tl.to(panels, { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out', stagger: 0.15 }, 0.2)
      pop(byKey('team-l'), 0.6)

      // 2. the rigid process draws one segment at a time; waypoints pop as the line reaches them
      const segStart = []
      let t = DRAW_START
      SEG.forEach((len, i) => {
        const d = len / SPEED
        segStart.push([t, d])
        tl.to(reveal, { attr: { 'stroke-dashoffset': L - CUM[i + 1] * scale }, duration: d, ease: 'power1.inOut' }, t)
        t += d + STEP_GAP
      })
      const reach = (pt) => {
        const s = along(pt)
        const i = Math.max(0, CUM.findIndex((c) => c >= s) - 1)
        const [t0, d] = segStart[Math.min(i, segStart.length - 1)]
        return t0 + d * Math.min(1, (s - CUM[i]) / SEG[i])
      }
      ;[...RINGS, ...DOTS].forEach((pt) => pop(byKey(`${pt[0]}`), reach(pt) - 0.05, 'back.out(2.4)', 0.3))
      pop(byKey('stack-l'), reach(CONNECT))
      const drawEnd = t

      // 3. the rethought way: nodes, one free curve, its dot, the caption
      const R0 = drawEnd + 0.1
      pop(byKey('team-r'), R0)
      pop(byKey('stack-r'), R0 + 0.12)
      tl.to(curve, { attr: { 'stroke-dashoffset': 0 }, duration: 0.8, ease: 'power2.inOut' }, R0 + 0.25)
      pop(byKey('curve-dot'), R0 + 0.6, 'back.out(2.4)', 0.3)
      tl.to(caption, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, R0 + 0.95)

      // 4. hold the finished frame, then fade out (no colour pulse along the paths)
      tl.to(scene, { opacity: 0, duration: 0.4, ease: 'power1.in' }, R0 + 2.8)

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
  }, [loop, seek])

  const grad = (name, x1, y1, x2, y2) => (
    <linearGradient key={name} id={id(name)} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
      <stop offset="0.05" stopColor={INK} />
      <stop offset="0.6" stopColor="#CB429F" />
      <stop offset="1" stopColor={ORANGE} />
    </linearGradient>
  )
  const BODY_A = 'M250.72 127.48C250.72 127.56 250.72 127.64 250.72 127.72H260.69C260.69 127.64 260.69 127.56 260.69 127.48C260.69 124.82 258.45 122.66 255.7 122.66C252.95 122.66 250.72 124.82 250.72 127.48Z'
  const BODY_B = 'M241.37 127.48C241.37 127.56 241.37 127.64 241.38 127.72H251.34C251.34 127.64 251.35 127.56 251.35 127.48C251.35 124.82 249.11 122.66 246.36 122.66C243.61 122.66 241.37 124.82 241.37 127.48Z'
  // a person: gradient body with a white outline outside it (Figma's outside stroke), gradient head
  const outside = (body, mask, maskX) => (
    <mask id={id(mask)} maskUnits="userSpaceOnUse" x={maskX} y="121.66" width="12" height="8">
      <rect x={maskX} y="121.66" width="12" height="8" fill="#fff" />
      <path d={body} fill="#000" />
    </mask>
  )
  const person = (body, mask, head, bodyGrad, headGrad) => (
    <>
      <path d={body} fill={url(bodyGrad)} />
      <path d={body} stroke="#fff" strokeWidth="1.95" mask={url(mask)} />
      <circle cx={head} cy="120.18" r="2.71" fill={url(headGrad)} />
    </>
  )
  const teamNode = (
    <>
      <circle cx="251.19" cy="122.37" r="16.67" fill="#fff" stroke={url('ringP')} strokeWidth="1.07" filter={url('shadow')} />
      {person(BODY_A, 'mA', 255.7, 'bodyA', 'headA')}
      {person(BODY_B, 'mB', 246.37, 'bodyB', 'headB')}
    </>
  )
  const stackNode = (
    <>
      <circle cx="366.3" cy="122.37" r="16.67" fill="#fff" stroke={url('ringS')} strokeWidth="1.07" filter={url('shadow')} />
      <path
        d="M373.87 124.16L373.53 123.96L367.71 127.29C367.02 127.68 366.17 127.68 365.48 127.29L359.66 123.96L359.32 124.16C358.73 124.49 358.73 125.35 359.32 125.68L365.48 129.2C366.17 129.59 367.02 129.59 367.71 129.2L373.87 125.68C374.46 125.35 374.46 124.49 373.87 124.16Z"
        fill={url('stk1')}
      />
      <path
        d="M373.87 121.61L373.53 121.42L367.71 124.74C367.02 125.13 366.17 125.13 365.48 124.74L359.66 121.42L359.32 121.61C358.73 121.95 358.73 122.8 359.32 123.14L359.66 123.33L365.48 126.65C366.17 127.04 367.02 127.04 367.71 126.65L373.53 123.33L373.87 123.14C374.46 122.8 374.46 121.95 373.87 121.61Z"
        fill={url('stk2')}
      />
      <path
        d="M359.32 120.58L359.66 120.77L365.48 124.09C366.17 124.48 367.02 124.48 367.71 124.09L373.53 120.77L373.87 120.58C374.46 120.24 374.46 119.39 373.87 119.05L367.7 115.55C367.02 115.16 366.17 115.16 365.48 115.55L359.32 119.05C358.73 119.39 358.73 120.24 359.32 120.58Z"
        fill={url('stk3')}
      />
    </>
  )

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 427 244"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        role="img"
        aria-label="Rethink the work: a rigid, winding process replaced by one direct flow"
      >
        <defs>
          <radialGradient id={id('glow')} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(213.5 122) scale(186.5 186)">
            <stop stopColor="#FADBE5" />
            <stop offset="0.7" stopColor="#FDEAEF" />
            <stop offset="1" stopColor="#FBF6F3" stopOpacity="0" />
          </radialGradient>
          {grad('ringP', 235.05, 118.05, 267.32, 126.7)}
          {grad('ringS', 350.16, 118.05, 382.43, 126.7)}
          {grad('bodyA', 251.98, 124.04, 261.51, 122.75)}
          {grad('headA', 253.67, 118.95, 258.93, 118.59)}
          {grad('bodyB', 242.64, 124.04, 252.17, 122.75)}
          {grad('headB', 244.35, 118.95, 249.6, 118.59)}
          {grad('stk1', 358.88, 125.99, 369.48, 133.92)}
          {grad('stk2', 358.88, 123.44, 369.48, 131.38)}
          {grad('stk3', 358.88, 118.59, 372.6, 124.81)}
          <filter id={id('shadow')} x="-50%" y="-50%" width="220%" height="220%" colorInterpolationFilters="sRGB">
            <feDropShadow dx="3.22" dy="5.37" stdDeviation="3.22" floodColor="#80127D" floodOpacity="0.1" />
          </filter>
          {outside(BODY_A, 'mA', 249.69)}
          {outside(BODY_B, 'mB', 240.35)}
          <mask id={id('route')} maskUnits="userSpaceOnUse" x="0" y="0" width="427" height="244">
            <path data-reveal d={ROUTE} stroke="#fff" strokeWidth="5" fill="none" />
          </mask>
        </defs>

        <rect width="427" height="244" fill="#F9F7FA" />
        <g data-scene>
          <path data-glow d="M213.5 308C316.5 308 400 224.72 400 122C400 19.28 316.5 -64 213.5 -64C110.5 -64 27 19.28 27 122C27 224.72 110.5 308 213.5 308Z" fill={url('glow')} />

          {/* right panel: the rethought way */}
          <rect data-panel data-origin="308.9 122.06" x="217.8" y="65" width="182.2" height="114.1" rx="11.83" fill="#fff" stroke="#CB429F" strokeOpacity="0.27" strokeWidth="0.645" />
          <path data-curve d={CURVE} pathLength={1} stroke={INK} strokeWidth="0.807" />
          <circle data-pop="curve-dot" data-origin="308.78 118.65" cx="308.78" cy="118.65" r="2.73" fill={ORANGE} />
          <g data-pop="team-r" data-origin="251.19 122.37">{teamNode}</g>
          <g data-pop="stack-r" data-origin="366.3 122.37">{stackNode}</g>

          {/* left panel: the old, square-routed process */}
          <rect data-panel data-origin="117.1 122.06" x="26" y="65" width="182.2" height="114.1" rx="11.83" fill="#fff" stroke="#CB429F" strokeOpacity="0.27" strokeWidth="0.645" />
          <path d={DASHES} mask={url('route')} stroke={INK} strokeWidth="0.807" />
          <g data-pop="stack-l" data-origin="180.9 120.94">
            <path d="M164.23 120.93H159.93" stroke={INK} strokeWidth="0.807" />
            <g transform={LEFT_STACK}>{stackNode}</g>
          </g>
          <g data-pop="team-l" data-origin="52.89 122.01">
            <g transform={LEFT_TEAM}>{teamNode}</g>
          </g>
          {RINGS.map(([x, y]) => (
            <circle key={x} data-pop={`${x}`} data-origin={`${x} ${y}`} cx={x} cy={y} r="2.19" fill="#FEFBFE" stroke={INK} strokeWidth="1.07" />
          ))}
          {DOTS.map(([x, y]) => (
            <circle key={x} data-pop={`${x}`} data-origin={`${x} ${y}`} cx={x} cy={y} r="2.73" fill={ORANGE} />
          ))}

          <text data-caption x="214.5" y="208.6" textAnchor="middle" fontSize="18" fontWeight="600" fill="#0F172A" fontFamily="var(--font-sans)">
            Rethink the work
          </text>
        </g>
      </svg>
    </div>
  )
}
