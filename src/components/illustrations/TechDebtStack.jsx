'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

// Figma 427×244 "Tech debt slows everything down": four tilted cards stacked on a base system, a lilac
// arc glow behind and a speedometer that drops toward slow as each layer lands (≈7s loop).
const PLUM = '#690375'
const CORAL = '#E84C20'
const LABEL = '#2E2A36'
const FADE_OUT = 6.2
// bottom → top; x/y is the card centre, r its resting tilt, icon/div/text are offsets from the card's left edge
const CARDS = [
  { key: 'base', label: 'Base System', x: 214, y: 165, w: 202, h: 40, r: 0, icon: 29.5, div: 60.5, text: 71.5, color: '#6E3F7E' },
  { key: 'dup', label: 'Duplicate Automation', x: 218, y: 125.6, w: 183, h: 36.5, r: -1.6, icon: 26, div: 47, text: 58.5 },
  { key: 'unused', label: 'Unused Fields', x: 214.6, y: 86.2, w: 162, h: 37, r: 2, icon: 26, div: 47, text: 58.5 },
  { key: 'custom', label: 'Custom Code', x: 226, y: 44, w: 161, h: 39, r: 6.2, icon: 26, div: 47, text: 58.5 },
]
// gauge: pivot, radius, tick angles (degrees, 180 = pointing left) and where the needle rests (slow)
const G = { x: 217, y: 220, r: 28 }
const TICKS = [160, 130, 100, 70, 40]
const NEEDLE_DEG = 150
const polar = (deg, r) => [G.x + r * Math.cos((deg * Math.PI) / 180), G.y - r * Math.sin((deg * Math.PI) / 180)]

export default function TechDebtStack({ className = '', loop = true, seek, onComplete }) {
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
      const glow = q('[data-glow]')
      const cards = q('[data-card]')
      const marks = q('[data-mark]')
      const gauge = q('[data-gauge]')
      const needle = q('[data-needle]')

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        gsap.set(glow, { svgOrigin: '215 289', scale: 0.9, opacity: 0 })
        gsap.set(cards[0], { opacity: 0, y: 14, rotation: 0, transformOrigin: '50% 100%' })
        cards.slice(1).forEach((c, i) => gsap.set(c, { opacity: 0, y: -46, rotation: i % 2 ? 9 : -9, transformOrigin: '50% 100%' }))
        gsap.set(marks, { opacity: 0, scale: 0.6, transformOrigin: '50% 50%' })
        gsap.set(gauge, { opacity: 0, y: 6 })
        // needle starts pointing up-right (fast) and is pushed down toward slow by every layer
        gsap.set(needle, { svgOrigin: `${G.x} ${G.y}`, rotation: 110 })
      }
      reset()

      const tl = gsap.timeline({
        repeat: loop ? -1 : 0,
        repeatDelay: 0.3,
        onRepeat: reset,
        onComplete: () => onCompleteRef.current?.(),
        defaults: { lazy: false },
      })

      // 1. glow, base system and the gauge
      tl.to(glow, { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' }, 0.05)
      tl.to(cards[0], { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.2)
      tl.to(gauge, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 0.35)

      // 2. each layer drops on, settles at its tilt, the stack below dips and the needle falls
      const needleSteps = [78, 42, 0]
      cards.slice(1).forEach((c, i) => {
        const T = 0.85 + i * 0.5
        tl.to(c, { opacity: 1, duration: 0.18, ease: 'none' }, T)
        tl.to(c, { y: 0, duration: 0.42, ease: 'power3.in' }, T)
        tl.to(c, { rotation: 0, duration: 0.6, ease: 'back.out(2.2)' }, T + 0.2)
        tl.to(cards.slice(0, i + 1), { y: 1.6, duration: 0.08, ease: 'power1.out' }, T + 0.42)
        tl.to(cards.slice(0, i + 1), { y: 0, duration: 0.3, ease: 'back.out(3)' }, T + 0.5)
        tl.to(needle, { rotation: needleSteps[i], duration: 0.55, ease: 'back.out(1.6)' }, T + 0.42)
      })

      // 3. the stack vibrates under the load, marks pulse, the needle shudders near slow
      const W = 2.6
      tl.to(marks, { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(2)', stagger: 0.08 }, W)
      cards.slice(1).forEach((c, i) => {
        tl.to(c, { rotation: i % 2 ? -1.4 : 1.4, duration: 0.07, ease: 'sine.inOut', repeat: 9, yoyo: true }, W + i * 0.04)
        tl.to(c, { rotation: 0, duration: 0.15, ease: 'sine.out' }, W + 0.7 + i * 0.04)
      })
      tl.to(marks, { x: (i) => (i < 2 ? -1.5 : 1.5), duration: 0.09, ease: 'sine.inOut', repeat: 7, yoyo: true }, W)
      tl.to(needle, { rotation: -6, duration: 0.09, ease: 'sine.inOut', repeat: 7, yoyo: true }, W)
      tl.to(needle, { rotation: 0, duration: 0.2, ease: 'sine.out' }, W + 0.75)
      // a second, smaller tremor
      const W2 = 4.2
      cards.slice(1).forEach((c, i) => {
        tl.to(c, { rotation: i % 2 ? -0.9 : 0.9, duration: 0.07, ease: 'sine.inOut', repeat: 5, yoyo: true }, W2 + i * 0.04)
        tl.to(c, { rotation: 0, duration: 0.15, ease: 'sine.out' }, W2 + 0.45 + i * 0.04)
      })
      tl.fromTo(marks, { opacity: 1 }, { opacity: 0.35, duration: 0.15, repeat: 3, yoyo: true, ease: 'sine.inOut', immediateRender: false }, W2)
      tl.to(needle, { rotation: -4, duration: 0.09, ease: 'sine.inOut', repeat: 5, yoyo: true }, W2)
      tl.to(needle, { rotation: 0, duration: 0.2, ease: 'sine.out' }, W2 + 0.55)

      // 4. fade out
      tl.to(scene, { opacity: 0, duration: 0.4, ease: 'power1.in' }, FADE_OUT)

      if (seek != null) {
        tl.pause(seek, false)
        gsap.ticker.tick()
        return
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        tl.pause(5.5)
        return
      }

      const onVisibility = () => (document.hidden ? tl.pause() : tl.play())
      document.addEventListener('visibilitychange', onVisibility)
      return () => document.removeEventListener('visibilitychange', onVisibility)
    }, root)

    return () => ctx.revert()
  }, [loop, seek])

  const grad = `url(#${uid}-icon)`
  const icons = {
    // </>
    custom: (
      <g stroke={grad} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-5 -5.5 L-10.5 0 L-5 5.5" />
        <path d="M2 -7.5 L-2 7.5" />
        <path d="M5 -5.5 L10.5 0 L5 5.5" />
      </g>
    ),
    // a form with an "x" badge
    unused: (
      <g>
        <rect x="-10" y="-7.5" width="19" height="14" rx="2.5" stroke={grad} strokeWidth="1.6" />
        <path d="M-6.5 -2.5 H3.5 M-6.5 1.5 H0" stroke={grad} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="8" cy="6" r="5" fill={CORAL} stroke="#fff" strokeWidth="1.2" />
        <path d="M6.3 4.3 L9.7 7.7 M9.7 4.3 L6.3 7.7" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    ),
    // two chasing arrows
    dup: (
      <g stroke={grad} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-7.6 -1.2 A7.6 7.6 0 0 1 5.6 -5.2" />
        <path d="M6.6 -9.2 L6.2 -4.6 L1.6 -5" />
        <path d="M7.6 1.2 A7.6 7.6 0 0 1 -5.6 5.2" />
        <path d="M-6.6 9.2 L-6.2 4.6 L-1.6 5" />
      </g>
    ),
    // database
    base: (
      <g>
        <path d="M-7.5 -5.5 A7.5 2.6 0 0 1 7.5 -5.5 V5.4 A7.5 2.6 0 0 1 -7.5 5.4 Z" fill={`url(#${uid}-db)`} />
        <path d="M-7.5 -1.9 A7.5 2.6 0 0 0 7.5 -1.9 M-7.5 1.9 A7.5 2.6 0 0 0 7.5 1.9" stroke="#fff" strokeWidth="1.1" />
      </g>
    ),
  }

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg viewBox="0 0 427 244" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" role="img" aria-label="Tech debt slows everything down">
        <defs>
          {/* each ring is darkest at its rim and fades toward the next one */}
          <radialGradient id={`${uid}-r0`} gradientUnits="userSpaceOnUse" cx="215" cy="289" r="210">
            <stop offset="0.84" stopColor="#FCF5FA" />
            <stop offset="0.99" stopColor="#F0D0E7" />
            <stop offset="1" stopColor="#F6E6F1" />
          </radialGradient>
          <radialGradient id={`${uid}-r1`} gradientUnits="userSpaceOnUse" cx="215" cy="289" r="181">
            <stop offset="0.76" stopColor="#FDF6FA" />
            <stop offset="0.99" stopColor="#F2D6E8" />
            <stop offset="1" stopColor="#F8E8F2" />
          </radialGradient>
          <radialGradient id={`${uid}-r2`} gradientUnits="userSpaceOnUse" cx="215" cy="289" r="141">
            <stop offset="0.55" stopColor="#FFFFFF" />
            <stop offset="0.99" stopColor="#F6E1EE" />
            <stop offset="1" stopColor="#FAEDF5" />
          </radialGradient>
          <linearGradient id={`${uid}-fade`} gradientUnits="userSpaceOnUse" x1="0" y1="172" x2="0" y2="226">
            <stop stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="1" stopColor="#FFFFFF" />
          </linearGradient>
          <linearGradient id={`${uid}-border`} x1="0" y1="0.5" x2="1" y2="0.5">
            <stop offset="0" stopColor={PLUM} />
            <stop offset="0.6" stopColor="#CB429F" />
            <stop offset="1" stopColor={CORAL} />
          </linearGradient>
          <linearGradient id={`${uid}-icon`} gradientUnits="userSpaceOnUse" x1="-10" y1="-8" x2="10" y2="8">
            <stop offset="0" stopColor={PLUM} />
            <stop offset="0.55" stopColor="#CB429F" />
            <stop offset="1" stopColor={CORAL} />
          </linearGradient>
          <linearGradient id={`${uid}-db`} gradientUnits="userSpaceOnUse" x1="-6" y1="-8" x2="8" y2="8">
            <stop offset="0.2" stopColor="#8A1A86" />
            <stop offset="0.65" stopColor="#CB429F" />
            <stop offset="1" stopColor={CORAL} />
          </linearGradient>
        </defs>

        <rect width="427" height="244" fill="#fff" /> {/* a white card like the other two Legacy cards */}

        <g data-scene>
          <g data-glow>
            <circle cx="215" cy="289" r="210" fill={`url(#${uid}-r0)`} />
            <circle cx="215" cy="289" r="181" fill={`url(#${uid}-r1)`} />
            <circle cx="215" cy="289" r="141" fill={`url(#${uid}-r2)`} />
            <rect y="170" width="427" height="74" fill={`url(#${uid}-fade)`} />
          </g>

          {/* vibration marks */}
          <g stroke="#CB429F" strokeOpacity="0.5" strokeWidth="1" strokeLinecap="round">
            <path data-mark d="M123.5 61.5 Q119.5 66.5 122 71.5" />
            <path data-mark d="M128 63 Q125 67 127 71" />
            <path data-mark d="M314.5 99 Q318 104.5 315.5 110" />
            <path data-mark d="M319.5 98 Q323.5 104.5 320.5 111" />
          </g>

          {CARDS.map((c) => {
            const left = -c.w / 2
            return (
              <g key={c.key} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`}>
                <g data-card>
                  <rect x={left} y={-c.h / 2} width={c.w} height={c.h} rx="5.5" fill="#fff" stroke={`url(#${uid}-border)`} strokeWidth="1" />
                  <g transform={`translate(${left + c.icon} 0)`}>{icons[c.key]}</g>
                  <line x1={left + c.div} y1="-11" x2={left + c.div} y2="11" stroke={PLUM} strokeOpacity="0.85" strokeWidth="1" />
                  <text x={left + c.text} y="4" fontSize="10.5" fontWeight="450" fill={c.color ?? LABEL} fontFamily="var(--font-inter)">
                    {c.label}
                  </text>
                </g>
              </g>
            )
          })}

          {/* speedometer */}
          <g data-gauge>
            <path d={`M${G.x - G.r} ${G.y} A${G.r} ${G.r} 0 0 1 ${G.x + G.r} ${G.y}`} stroke={PLUM} strokeWidth="1.1" />
            {TICKS.map((deg) => {
              const [x1, y1] = polar(deg, 22)
              const [x2, y2] = polar(deg, 25.5)
              return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#CB429F" strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" />
            })}
            <g data-needle>
              <line x1={G.x} y1={G.y} x2={polar(NEEDLE_DEG, 19.5)[0]} y2={polar(NEEDLE_DEG, 19.5)[1]} stroke={CORAL} strokeWidth="2" strokeLinecap="round" />
            </g>
            <circle cx={G.x} cy={G.y} r="3" fill={CORAL} />
          </g>
        </g>
      </svg>
    </div>
  )
}
