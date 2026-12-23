'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * OutcomesChart — the second "AI demands a new playbook" card (Figma 426×244), animated with GSAP
 * like the home page KpiCards (≈6s loop, fades out and restarts). A bar chart rises along an S-curve
 * (first third blue, the rest sage) with the curve in #690375, three coral milestone dots and a ringed
 * end dot, captioned "Outcomes, not activity".
 *
 *  0.00  axes draw, caption fades in
 *  0.40  flat bars sweep in from the left
 *  1.20  coral dot pops in at the start of the curve
 *  1.60  the dot travels along the curve at a steady speed (1.6s); the line draws just behind it, the
 *        bars rise one after another in the same cadence, the milestone dots pop as it passes them,
 *        the ringed end node appears as it lands
 *  5.20  everything fades out; the loop restarts at 5.9
 *
 * Props: className, loop (default true), seek (dev only: pause the timeline at this second), onComplete
 */
const X0 = 68
const X1 = 360
const BASE = 192
const COUNT = 35
const CHART_H = 152
const FLAT = 18 // flat bar height before the dot passes
const DOTS = [0.2, 0.43, 0.73]
const TRAVEL_AT = 1.6
const TRAVEL_DUR = 1.6
const BAR_GROW = 0.2 // seconds a bar takes to rise to the curve
const BAR_LEAD = 0.18 // bars start rising this long before the dot reaches them
const FADE_OUT = 5.2

const smooth = (t) => {
  const c = Math.min(1, Math.max(0, t))
  return c * c * (3 - 2 * c)
}
// bar height as a fraction of the chart height along the S-curve
const curve = (u) => 0.14 + 0.78 * (0.55 * smooth(u * 1.15) + 0.45 * u)
const STEP = (X1 - X0) / (COUNT - 1)
const barU = (i) => i / (COUNT - 1)
const xAt = (u) => X0 + u * (X1 - X0)
const yAt = (u) => BASE - CHART_H * curve(u) - 4 // the line and dots ride 4px above the bar tops
const LINE = Array.from({ length: COUNT }, (_, i) => `${i ? 'L' : 'M'}${xAt(barU(i)).toFixed(1)} ${yAt(barU(i)).toFixed(1)}`).join(' ')

export default function OutcomesChart({ className = '', loop = true, seek, onComplete }) {
  const rootRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const scene = q('[data-scene]')
      const axes = q('[data-axes]')[0]
      const caption = q('[data-caption]')[0]
      const bars = q('[data-bar]')
      const line = q('[data-line]')[0]
      const dot = q('[data-dot]')[0]
      const milestones = q('[data-milestone]')
      const end = q('[data-end]')[0]
      const state = { u: 0 }

      const placeDot = () => gsap.set(dot, { attr: { cx: xAt(state.u), cy: yAt(state.u) } })

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        gsap.set(axes, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        gsap.set(caption, { opacity: 0 })
        bars.forEach((b) => gsap.set(b, { attr: { height: 0, y: BASE } }))
        gsap.set(line, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        state.u = 0
        placeDot()
        gsap.set(dot, { svgOrigin: `${xAt(0)} ${yAt(0)}`, scale: 0, opacity: 0 })
        milestones.forEach((m) => gsap.set(m, { svgOrigin: m.dataset.origin, scale: 0, opacity: 0 }))
        gsap.set(end, { svgOrigin: end.dataset.origin, scale: 0, opacity: 0 })
      }
      reset()

      const tl = gsap.timeline({
        repeat: loop ? -1 : 0,
        repeatDelay: 0.2,
        onRepeat: reset,
        onComplete: () => onCompleteRef.current?.(), // fires after the fade-out when loop is false
        defaults: { lazy: false },
      })

      // 1. axes + caption
      tl.to(axes, { attr: { 'stroke-dashoffset': 0 }, duration: 0.6, ease: 'power1.inOut' }, 0)
      tl.to(caption, { opacity: 1, duration: 0.3 }, 0.4)

      // 2. flat bars sweep in from the left
      bars.forEach((b, k) => {
        tl.to(b, { attr: { height: FLAT, y: BASE - FLAT }, duration: 0.2, ease: 'power2.out' }, 0.4 + k * 0.012)
      })

      // 3. dot pops in
      tl.to(dot, { scale: 1, opacity: 1, duration: 0.25, ease: 'back.out(2)' }, 1.2)

      // 4. dot travels at a constant speed; the line draws behind it; the bars rise one after another in
      // the same steady left-to-right cadence (each starts a touch before the dot reaches it, so it is at
      // full height as the dot passes — the last bar included); milestones pop as the dot passes them
      tl.to(state, { u: 1, duration: TRAVEL_DUR, ease: 'none', onUpdate: placeDot }, TRAVEL_AT)
      tl.to(line, { attr: { 'stroke-dashoffset': 0 }, duration: TRAVEL_DUR, ease: 'none' }, TRAVEL_AT)
      bars.forEach((b, k) => {
        const h = CHART_H * curve(barU(k))
        const at = TRAVEL_AT + barU(k) * TRAVEL_DUR - BAR_LEAD
        tl.to(b, { attr: { height: h, y: BASE - h }, duration: BAR_GROW, ease: 'power2.out' }, at)
      })
      milestones.forEach((m, i) => {
        tl.to(m, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2.5)' }, TRAVEL_AT + DOTS[i] * TRAVEL_DUR)
      })
      tl.to(end, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2)' }, TRAVEL_AT + TRAVEL_DUR - 0.05)
      tl.to(dot, { opacity: 0, duration: 0.15 }, TRAVEL_AT + TRAVEL_DUR)

      // 5. fade out
      tl.to(scene, { opacity: 0, duration: 0.5, ease: 'power1.in' }, FADE_OUT)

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
      <svg viewBox="0 0 426 244" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full max-sm:scale-[1.2]" role="img" aria-label="Outcomes, not activity">
        <g data-scene>
          <path data-axes d={`M57 25 V${BASE} H372`} stroke="#B9C8E6" strokeWidth="1" pathLength={1} />
          {Array.from({ length: COUNT }, (_, i) => (
            <rect key={i} data-bar x={xAt(barU(i)) - 1.3} y={BASE} width="2.6" height="0" rx="1.3" fill={barU(i) < 0.37 ? '#F0CFE6' : '#CB429F'} />
          ))}
          <path data-line d={LINE} stroke="#690375" strokeWidth="1.2" strokeLinecap="round" pathLength={1} />
          {DOTS.map((u) => (
            <circle key={u} data-milestone data-origin={`${xAt(u)} ${yAt(u)}`} cx={xAt(u)} cy={yAt(u)} r="4.5" fill="#E84C20" />
          ))}
          <g data-end data-origin={`${xAt(1)} ${yAt(1)}`}>
            <circle cx={xAt(1)} cy={yAt(1)} r="7" fill="#fff" stroke="#DADADA" strokeWidth="0.8" />
            <circle cx={xAt(1)} cy={yAt(1)} r="2.4" fill="#E84C20" />
          </g>
          <circle data-dot r="4.5" fill="#E84C20" />
          <text data-caption x="213" y="216" textAnchor="middle" fontSize="12" fontWeight="500" fill="#0F172A" fontFamily="var(--font-sans)">
            Outcomes, not activity
          </text>
        </g>
      </svg>
    </div>
  )
}
