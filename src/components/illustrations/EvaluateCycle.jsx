'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

// "AI is never one and done" card (Figma 3191:1121, 427×244). Loop ≈6.6s: the rings expand, the dotted
// orbit flows clockwise the whole time, a marker runs one lap and Secure, Valuable and Accurate pop in as it
// reaches them (the pentagon pulses on each), the pentagon turns a
// fifth (so it lands where it started), fade out. Props: className, loop (default true), seek (pause at
// this second).
const C = [214.786, 122.265]
const R = 73.7
const ORIGIN = `${C[0]} ${C[1]}`
const PLUM = [
  ['0.2', '#2C0E37'],
  ['0.744335', '#690375'],
  ['1', '#A03584'],
]
const BRAND = [
  ['0.05', '#690375'],
  ['0.6', '#CB429F'],
  ['1', '#E84C20'],
]
const POINTS = [
  { id: 'secure', label: 'Secure', x: 278, y: 86, g: [272, 82.5359, 284, 89.4641], px: 289.5, py: 72.5, pg: [289, 81.8827, 340.311, 119.055], ty: 89.1364 },
  { id: 'valuable', label: 'Valuable', x: 245, y: 189, g: [239, 185.536, 251, 192.464], px: 255.5, py: 183.5, pg: [255, 192.883, 306.311, 230.055], ty: 200.136 },
  { id: 'accurate', label: 'Accurate', x: 147, y: 95, g: [141, 91.5359, 153, 98.4641], px: 62.5, py: 81.5, pg: [62, 90.8827, 113.311, 128.055], ty: 98.1364 },
]
const ARROWS = [
  { o: [217.6, 48], d: 'M215.707 54.2929C215.077 54.9229 214 54.4767 214 53.5858V42.4142C214 41.5233 215.077 41.0771 215.707 41.7071L221.293 47.2929C221.683 47.6834 221.683 48.3166 221.293 48.7071L215.707 54.2929Z' },
  { o: [286.3, 141.5], d: 'M292.254 141.605C293.009 141.133 292.817 139.983 291.949 139.782L281.063 137.27C280.195 137.069 279.518 138.018 279.99 138.774L284.177 145.473C284.469 145.941 285.086 146.084 285.555 145.791L292.254 141.605Z' },
  { o: [165.6, 178.4], d: 'M161.655 182.556C161.655 183.447 162.732 183.893 163.362 183.263L171.262 175.363C171.892 174.733 171.445 173.656 170.555 173.656L162.655 173.656C162.103 173.656 161.655 174.104 161.655 174.656L161.655 182.556Z' },
]
const PENTAGON = 'M215 111L225.462 118.601L221.466 130.899H208.534L204.538 118.601L215 111Z'
// clockwise travel (degrees from 12 o'clock) to reach a point on the orbit
const travel = ([x, y]) => (((Math.atan2(y - C[1], x - C[0]) * 180) / Math.PI + 90) % 360 + 360) % 360

const LAP1 = [1.3, 2.8]
const SETTLE = 4.4
const FINAL = 5.3
const FADE_OUT = 6.2
const DASH = 2.805 / ((2 * Math.PI * R) / 68)

export default function EvaluateCycle({ className = '', loop = true, seek }) {
  const rootRef = useRef(null)
  const uid = useId().replace(/:/g, '')

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const scene = q('[data-scene]')
      const rings = q('[data-ring]')
      const core = q('[data-core]')
      const orbitWrap = q('[data-orbit-wrap]')
      const orbit = q('[data-orbit]')
      const pent = q('[data-pent]')
      const pulse = q('[data-pulse]')
      const runner = q('[data-runner]')
      const points = q('[data-point]')
      const pills = q('[data-pill]')
      const arrows = q('[data-arrow]')

      gsap.set(scene, { opacity: 1 })
      gsap.set(rings, { svgOrigin: ORIGIN, scale: 0.55, opacity: 0 })
      gsap.set(core, { svgOrigin: '215 122', scale: 0 })
      gsap.set(orbitWrap, { svgOrigin: ORIGIN, scale: 0.9, opacity: 0 })
      gsap.set(orbit, { attr: { 'stroke-dashoffset': DASH / 2 } })
      gsap.set(pent, { svgOrigin: '215 122', scale: 0, rotation: -72 })
      gsap.set(pulse, { svgOrigin: '215 122', scale: 1, opacity: 0 })
      gsap.set(runner, { svgOrigin: ORIGIN, rotation: 0, opacity: 0 })
      points.forEach((p) => gsap.set(p, { svgOrigin: p.dataset.origin, scale: 0, opacity: 0 }))
      pills.forEach((p) => gsap.set(p, { svgOrigin: p.dataset.origin, scale: 0.6, opacity: 0 }))
      arrows.forEach((a) => gsap.set(a, { svgOrigin: a.dataset.origin, scale: 0, opacity: 0 }))

      const tl = gsap.timeline({ paused: true, repeat: loop && seek == null ? -1 : 0, repeatDelay: 0.3, defaults: { lazy: false } })

      // the dotted orbit flows clockwise for the whole loop, a whole number of dash periods so it ends where Figma has it
      tl.to(orbit, { attr: { 'stroke-dashoffset': DASH / 2 - 6 }, duration: FINAL, ease: 'none' }, 0)

      // 1. rings expand, the white core and pentagon land, the orbit appears
      tl.to(rings, { scale: 1, opacity: 1, duration: 1.1, ease: 'power3.out', stagger: 0.12 }, 0.05)
      tl.to(core, { scale: 1, duration: 0.55, ease: 'back.out(1.6)' }, 0.35)
      tl.to(pent, { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(1.8)' }, 0.6)
      tl.to(orbitWrap, { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.5)

      // 2. first lap: the marker reaches each arrow and point in turn; points + labels pop, the pentagon pulses
      const [t1, d1] = LAP1
      tl.to(runner, { opacity: 1, duration: 0.25 }, t1 - 0.1)
      tl.fromTo(runner, { rotation: 0 }, { rotation: 360, duration: d1, ease: 'none', immediateRender: false }, t1)
      const beat = (t, strong, dur = 0.9) => {
        tl.to(pent, { scale: strong ? 1.22 : 1.12, duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 1 }, t)
        tl.fromTo(pulse, { scale: 1, opacity: strong ? 0.55 : 0.35 }, { scale: strong ? 2.6 : 2, opacity: 0, duration: dur, ease: 'power1.out', immediateRender: false }, t)
      }
      arrows.forEach((a, i) => {
        const t = t1 + (d1 * travel(ARROWS[i].o)) / 360
        tl.to(a, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2.2)' }, t - 0.05)
      })
      points.forEach((p, i) => {
        const t = t1 + (d1 * travel([POINTS[i].x, POINTS[i].y])) / 360
        tl.to(p, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2.6)' }, t - 0.05)
        tl.to(pills[i], { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.8)' }, t + 0.05)
        beat(t, false)
      })
      beat(t1 + d1, true)

      // 3. one lap only: the marker fades as it closes the loop
      tl.to(runner, { opacity: 0, duration: 0.3 }, t1 + d1 - 0.05)

      // 4. re-evaluated: the pentagon turns a fifth (identical outline) with a last pulse
      tl.to(pent, { rotation: 72, duration: 0.7, ease: 'power2.inOut' }, SETTLE)
      beat(SETTLE + 0.25, true, 0.6)

      // 5. fade out and restart
      if (loop) tl.to(scene, { opacity: 0, duration: 0.4, ease: 'power1.in' }, FADE_OUT)

      // reduced motion shows the finished (Figma) frame; seek parks the timeline at that second
      const still = reduced || seek != null
      if (still) tl.pause(reduced || seek == null ? FINAL : seek, false)
      else tl.play(0)

      const onVisibility = () => {
        if (document.hidden) tl.pause()
        else if (!still) tl.play()
      }
      document.addEventListener('visibilitychange', onVisibility)
      return () => document.removeEventListener('visibilitychange', onVisibility)
    }, root)

    return () => ctx.revert()
  }, [loop, seek])

  const grad = (id, [x1, y1, x2, y2], stops) => (
    <linearGradient key={id} id={`${uid}-${id}`} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits="userSpaceOnUse">
      {stops.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </linearGradient>
  )

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg viewBox="0 0 427 244" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full max-sm:scale-[1.15]" role="img" aria-label="AI is continuously evaluated to stay accurate, secure and valuable">
        <defs>
          <filter id={`${uid}-f0`} x="107.041" y="10.1121" width="214.917" height="214.917" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="bg" />
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
            <feMorphology radius="6.77778" operator="dilate" in="SourceAlpha" />
            <feOffset dy="-4.92929" />
            <feGaussianBlur stdDeviation="4.5904" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.49 0" />
            <feBlend mode="normal" in2="bg" result="shadow" />
            <feBlend mode="normal" in="SourceGraphic" in2="shadow" />
          </filter>
          <filter id={`${uid}-f1`} x="137.1" y="35.9984" width="155.8" height="156.777" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="bg" />
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
            <feMorphology radius="9" operator="dilate" in="SourceAlpha" />
            <feOffset dy="-8" />
            <feGaussianBlur stdDeviation="7.45" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.81 0" />
            <feBlend mode="normal" in2="bg" result="shadow" />
            <feBlend mode="normal" in="SourceGraphic" in2="shadow" />
          </filter>
          <linearGradient id={`${uid}-halo`} x1="166.035" y1="51.9453" x2="245.925" y2="193.687" gradientUnits="userSpaceOnUse">
            <stop offset="0.0610202" stopColor="#F04C2E" stopOpacity="0.65" />
            <stop offset="0.282715" stopColor="#F04C2E" stopOpacity="0.34" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.19" />
          </linearGradient>
          <linearGradient id={`${uid}-dotted`} x1="214.786" y1="48.6016" x2="214.786" y2="195.928" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E84C20" />
            <stop offset="1" stopColor="#CB429F" />
          </linearGradient>
          <linearGradient id={`${uid}-glow`} x1="150.908" y1="125.837" x2="314.518" y2="123.078" gradientUnits="userSpaceOnUse">
            <stop offset="0.118805" stopColor="#CF4995" stopOpacity="0.43" />
            <stop offset="0.452972" stopColor="#CF4995" stopOpacity="0.25" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.15" />
          </linearGradient>
          {grad('pent', [219, 114.5, 204, 137], PLUM)}
          {POINTS.map((p) => grad(`${p.id}-dot`, p.g, PLUM))}
          {POINTS.map((p) => grad(`${p.id}-pill`, p.pg, BRAND))}
        </defs>

        <g data-scene>
          <g opacity="0.77">
            <g data-ring>
              <path d="M214.5 214C265.034 214 306 173.034 306 122.5C306 71.9659 265.034 31 214.5 31C163.966 31 123 71.9659 123 122.5C123 173.034 163.966 214 214.5 214Z" fill="#CB429F" fillOpacity="0.1" filter={`url(#${uid}-f0)`} />
            </g>
            <g data-ring>
              <circle cx="215" cy="123" r="74" fill={`url(#${uid}-halo)`} opacity="0.45" />
            </g>
            <g data-orbit-wrap>
              {/* Figma's dotted ring: 68 dashes of 2.8 on r 73.7, one centred at 6 o'clock */}
              <circle data-orbit cx={C[0]} cy={C[1]} r={R} stroke={`url(#${uid}-dotted)`} strokeWidth="0.846385" opacity="0.45" pathLength={68} strokeDasharray={`${DASH} ${1 - DASH}`} strokeDashoffset={DASH / 2} />
            </g>
            {POINTS.map((p) => (
              <g key={p.id} data-point data-origin={`${p.x} ${p.y}`}>
                <circle cx={p.x} cy={p.y} r="6.445" fill="white" strokeWidth="0.89" stroke={`url(#${uid}-${p.id}-dot)`} />
                <circle cx={p.x} cy={p.y} r="3" fill="#E84C20" />
              </g>
            ))}
          </g>
          <g opacity="0.65">
            <g data-ring>
              <ellipse cx="215.002" cy="122.388" rx="53.9981" ry="54.4868" fill={`url(#${uid}-glow)`} fillOpacity="0.72" opacity="0.6" filter={`url(#${uid}-f1)`} />
            </g>
            <g data-core>
              <circle cx="215" cy="122" r="30" fill="white" />
            </g>
          </g>

          <circle data-pulse cx="215" cy="122" r="16" stroke="#CB429F" strokeWidth="0.8" opacity="0" />
          <g data-pent>
            <path d={PENTAGON} fill={`url(#${uid}-pent)`} />
          </g>

          {POINTS.map((p) => (
            <g key={p.id} data-pill data-origin={`${p.px + 36} ${p.py + 13}`}>
              <rect x={p.px} y={p.py} width="72" height="26" rx="13" fill="white" stroke={`url(#${uid}-${p.id}-pill)`} />
              <text x={p.px + 36} y={p.ty} textAnchor="middle" fontSize="10" fontWeight="400" fill="#0F172A" fontFamily="var(--font-sans)">
                {p.label}
              </text>
            </g>
          ))}

          {ARROWS.map((a) => (
            <g key={a.d} data-arrow data-origin={a.o.join(' ')}>
              <path d={a.d} fill="#690375" />
            </g>
          ))}

          {/* the marker that runs the cycle (hidden in the still frame) */}
          <g data-runner opacity="0">
            <circle cx={C[0]} cy={C[1]} r={R} stroke="#CB429F" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" pathLength={1} strokeDasharray="0.09 0.91" strokeDashoffset="0.09" transform={`rotate(-90 ${C[0]} ${C[1]})`} />
            <circle cx={C[0]} cy={C[1] - R} r="6" fill="#E84C20" opacity="0.18" />
            <circle cx={C[0]} cy={C[1] - R} r="3" fill="#E84C20" />
          </g>
        </g>
      </svg>
    </div>
  )
}
