'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * FieldServiceFlow — Workflows panel illustration for the Field Service tab.
 * Artwork: the v2 design "Field service.png" (1682×660, drawn straight on white; coordinates are that
 * image's own pixels): three soft concentric arcs (pink, pink, peach) rising from the bottom and fading to
 * white, and a white 413×295 checklist card (20px radius, 1px #F0D2E7 border). Four steps joined by a
 * dotted purple line: three plum → purple check discs and a last orange → magenta one, text Inter 23px.
 * (The design repeats "Read PO from email" as placeholder copy on the first three rows; the field
 * service steps below are used instead.)
 *
 *  0.00  the arcs rise from the bottom edge, outer first (0.2s apart)
 *  0.60  the card rises in
 *  1.10  steps every 0.85s: grey text + a spinning ring, then the check disc pops, its tick draws, the
 *        text darkens left → right and the dotted line runs down to the next step; the last step's
 *        warm check pulses a soft halo
 *  7.40  everything fades out; the loop restarts at 8.0
 *
 * The parent remounts it each time the tab is shown. With reduced motion the finished checklist is shown
 * without movement.
 * Props: className, loop (default true), seek (dev only: pause at this second)
 */

const W = 1682
const H = 660
const FONT = 'var(--font-sans)'
const TEXT = '#1D1A26'
const TEXT_PENDING = '#C9C4CC'
const CX = 689
const TEXT_X = 737
const ROWS = [
  { y: 232, lines: ['IoT alert on pump bearing'] },
  { y: 288, lines: ['Pulled asset history'] },
  { y: 344, lines: ['Guided the repair'] },
  { y: 400, lines: ['Flagged a replacement', 'opportunity'], warm: true },
]
const ARCS = [
  { rx: 735, ry: 518, color: '#E9A9D6', id: 'outer' },
  { rx: 600, ry: 398, color: '#ECB3DA', id: 'mid' },
  { rx: 462, ry: 276, color: '#F4C6C4', id: 'inner' },
]
const ARC_CY = 600
const ROW_START = 1.1
const ROW_GAP = 0.85
const HOLD_AT = 5.0
const FADE_AT = 7.4

export default function FieldServiceFlow({ className = '', loop = true, seek }) {
  const rootRef = useRef(null)
  const uid = useId().replace(/:/g, '')

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const scene = q('[data-scene]')
      const arcs = q('[data-arc]')
      const card = q('[data-card]')[0]
      const rows = q('[data-row]')
      const sweeps = q('[data-sweep]')
      const links = q('[data-link]')
      const halo = q('[data-halo]')[0]

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        gsap.set(arcs, { opacity: 0, scaleX: 0.75, scaleY: 0.35, svgOrigin: `840 ${H}` })
        gsap.set(card, { opacity: 0, y: 24 })
        rows.forEach((row) => {
          const cy = Number(row.dataset.cy)
          gsap.set(row.querySelector('[data-pending]'), { opacity: 0 })
          gsap.set(row.querySelector('[data-spinner]'), { opacity: 0, rotation: 0, svgOrigin: `${CX} ${cy}` })
          gsap.set(row.querySelector('[data-check]'), { scale: 0, svgOrigin: `${CX} ${cy}` })
          gsap.set(row.querySelector('[data-tick]'), { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        })
        gsap.set(sweeps, { attr: { width: 0 } })
        gsap.set(links, { attr: { height: 0 } })
        gsap.set(halo, { opacity: 0, scale: 1, svgOrigin: `${CX} ${ROWS[3].y}` })
      }
      reset()

      const tl = gsap.timeline({ repeat: loop ? -1 : 0, repeatDelay: 0.2, onRepeat: reset, defaults: { lazy: false } })

      // 1. arcs rise from the bottom edge, outer first
      arcs.forEach((a, i) => {
        tl.to(a, { opacity: 1, duration: 0.35, ease: 'power1.out' }, i * 0.2)
        tl.to(a, { scaleX: 1, scaleY: 1, duration: 0.9, ease: 'power2.out' }, i * 0.2)
      })

      // 2. card
      tl.to(card, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.6)

      // 3. steps
      rows.forEach((row, i) => {
        const t = ROW_START + i * ROW_GAP
        const spinner = row.querySelector('[data-spinner]')
        tl.to(row.querySelector('[data-pending]'), { opacity: 1, duration: 0.2 }, t)
        tl.to(spinner, { opacity: 1, duration: 0.12 }, t)
        tl.to(spinner, { rotation: 540, duration: 0.5, ease: 'none' }, t)
        tl.to(spinner, { opacity: 0, duration: 0.1 }, t + 0.45)
        tl.to(row.querySelector('[data-check]'), { scale: 1, duration: 0.3, ease: 'back.out(2.2)' }, t + 0.45)
        tl.to(row.querySelector('[data-tick]'), { attr: { 'stroke-dashoffset': 0 }, duration: 0.2, ease: 'power1.out' }, t + 0.58)
        tl.to(sweeps[i], { attr: { width: 300 }, duration: 0.45, ease: 'power1.inOut' }, t + 0.5)
        if (links[i]) tl.to(links[i], { attr: { height: 24 }, duration: 0.25, ease: 'power1.inOut' }, t + 0.65)
      })

      // 4. the last (warm) step pulses
      const warmAt = ROW_START + 3 * ROW_GAP + 0.75
      ;[0, 1.2].forEach((d) => tl.fromTo(halo, { opacity: 0.5, scale: 1 }, { opacity: 0, scale: 2.2, duration: 1, ease: 'power2.out', immediateRender: false }, warmAt + d))

      // 5. fade out
      tl.to(scene, { opacity: 0, duration: 0.5, ease: 'power1.in' }, FADE_AT)

      if (seek != null) {
        tl.pause(seek, false)
        gsap.ticker.tick()
        return
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        tl.pause(HOLD_AT)
        return
      }

      const onVisibility = () => (document.hidden ? tl.pause() : tl.play())
      document.addEventListener('visibilitychange', onVisibility)
      return () => document.removeEventListener('visibilitychange', onVisibility)
    }, root)

    return () => ctx.revert()
  }, [loop, seek])

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        role="img"
        aria-label="Field service checklist: IoT alert on pump bearing, pulled asset history, guided the repair, flagged a replacement opportunity"
      >
        <defs>
          {/* each band is strongest along its rim and melts towards the next one (no SVG filters) */}
          {ARCS.map((a) => (
            <radialGradient key={a.id} id={`${uid}-arc-${a.id}`} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0.72" stopColor={a.color} stopOpacity="0.04" />
              <stop offset="0.93" stopColor={a.color} stopOpacity="0.3" />
              <stop offset="0.985" stopColor={a.color} stopOpacity="0.42" />
              <stop offset="1" stopColor={a.color} stopOpacity="0.15" />
            </radialGradient>
          ))}
          <linearGradient id={`${uid}-fade`} x1="0" y1="420" x2="0" y2="540" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" stopOpacity="0" />
            <stop offset="0.6" stopColor="#fff" stopOpacity="0.8" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <linearGradient id={`${uid}-done`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0.1" stopColor="#2C0E37" />
            <stop offset="1" stopColor="#690375" />
          </linearGradient>
          <linearGradient id={`${uid}-warm`} x1="0" y1="0.3" x2="1" y2="0.7">
            <stop offset="0" stopColor="#E84C20" />
            <stop offset="1" stopColor="#CB429F" />
          </linearGradient>
          {ROWS.map((r, i) => (
            <clipPath key={r.y} id={`${uid}-sweep-${i}`}>
              <rect data-sweep x={TEXT_X - 2} y={r.y - 24} width="0" height={r.lines.length * 30 + 22} />
            </clipPath>
          ))}
          {ROWS.slice(0, -1).map((r, i) => (
            <clipPath key={r.y} id={`${uid}-link-${i}`}>
              <rect data-link x={CX - 3} y={r.y + 16} width="6" height="0" />
            </clipPath>
          ))}
        </defs>

        <g data-scene>
          {/* arcs + the fade to white over their lower part */}
          {ARCS.map((a, i) => (
            <g key={a.id} data-arc>
              {i > 0 && <ellipse cx="840" cy={ARC_CY} rx={a.rx} ry={a.ry} fill="#fff" fillOpacity="0.55" />}
              <ellipse cx="840" cy={ARC_CY} rx={a.rx} ry={a.ry} fill={`url(#${uid}-arc-${a.id})`} />
            </g>
          ))}
          <rect x="0" y="420" width={W} height={H - 420} fill={`url(#${uid}-fade)`} />

          <g data-card>
            <rect x="634" y="182" width="413" height="295" rx="20" fill="#fff" stroke="#F0D2E7" strokeWidth="1.5" />

            {/* dotted line between the steps (revealed through a growing clip) */}
            {ROWS.slice(0, -1).map((r, i) => (
              <path key={r.y} d={`M${CX} ${r.y + 17}V${r.y + 39}`} stroke="#690375" strokeWidth="1.6" strokeDasharray="2 3" clipPath={`url(#${uid}-link-${i})`} />
            ))}

            {ROWS.map((r, i) => (
              <g key={r.y} data-row data-cy={r.y}>
                {r.warm && <circle data-halo cx={CX} cy={r.y} r="16" fill="#E84C20" />}
                <circle data-spinner cx={CX} cy={r.y} r="13" stroke={r.warm ? '#E84C20' : '#690375'} strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray="0.65 0.35" />
                <circle data-check cx={CX} cy={r.y} r="16" fill={`url(#${uid}-${r.warm ? 'warm' : 'done'})`} />
                <path
                  data-tick
                  d={`M${CX - 6.5} ${r.y + 0.5}L${CX - 2} ${r.y + 5}L${CX + 6.5} ${r.y - 4.5}`}
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength="1"
                />
                {/* grey "pending" text, then the dark text swept in over it */}
                <text data-pending x={TEXT_X} y={r.y + 9} fontSize="23" fill={TEXT_PENDING} fontFamily={FONT}>
                  {r.lines.map((l, k) => (
                    <tspan key={l} x={TEXT_X} dy={k ? 30 : 0}>
                      {l}
                    </tspan>
                  ))}
                </text>
                <g clipPath={`url(#${uid}-sweep-${i})`}>
                  <text x={TEXT_X} y={r.y + 9} fontSize="23" fill={TEXT} fontFamily={FONT}>
                    {r.lines.map((l, k) => (
                      <tspan key={l} x={TEXT_X} dy={k ? 30 : 0}>
                        {l}
                      </tspan>
                    ))}
                  </text>
                </g>
              </g>
            ))}
          </g>
        </g>
      </svg>
    </div>
  )
}
