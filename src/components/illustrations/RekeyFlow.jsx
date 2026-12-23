'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

// "Disconnected systems trap the work" card (Figma 428×244): CRM and ERP panels whose dashed links fail to
// meet, an order rekeyed by hand between them, and an AI chip that is left with an error badge.
const LIFT = 26 // foreground lift (viewBox units) that centres the artwork vertically in its card
const PLUM = '#2C0E37'
const PURPLE = '#690375'
const MAGENTA = '#CB429F'
const ORANGE = '#E84C20'
const FADE_OUT = 6.5
const CX = 208.5 // centre line of the gap between the panels
const LINKS = ['M171.5 117.5 H199.5', 'M246.5 117.5 H217.5']
const SPARKS = [-160, -125, -90, -55, -20].map((a) => {
  const r = (a * Math.PI) / 180
  const p = (d) => `${(CX + Math.cos(r) * d).toFixed(2)} ${(112 + Math.sin(r) * d).toFixed(2)}`
  return `M${p(7.5)} L${p(11.5)}`
})
const ROWS = [
  { y: 103, h: 13.5, w: 40, hl: true },
  { y: 119.5, h: 13, w: 38.5 },
  { y: 135.5, h: 13, w: 38.5 },
]

export default function RekeyFlow({ className = '', loop = true, seek, onComplete }) {
  const rootRef = useRef(null)
  const uid = useId().replace(/:/g, '')
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      // reduced motion: leave the finished artwork as drawn
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches && seek == null) return

      const scene = q('[data-scene]')
      const halo = q('[data-halo]')
      const panels = q('[data-panel]')
      const rows = q('[data-row]')
      const fills = q('[data-fill]')
      const icons = q('[data-icon]')
      const links = q('[data-link]')
      const heads = q('[data-head]')
      const sparks = q('[data-sparks]')[0]
      const doc = q('[data-doc]')[0]
      const cycle = q('[data-cycle]')[0]
      const hl = q('[data-hl]')
      const chip = q('[data-chip]')[0]
      const badge = q('[data-badge]')[0]

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        gsap.set(halo, { svgOrigin: '208.5 155.6', scale: 0.9, opacity: 0 })
        panels.forEach((p) => gsap.set(p, { svgOrigin: p.dataset.origin, scale: 0.85, opacity: 0 }))
        gsap.set(rows, { opacity: 0, x: -6 })
        fills.forEach((f) => gsap.set(f, { svgOrigin: f.dataset.origin, scaleX: 0 }))
        icons.forEach((i) => gsap.set(i, { svgOrigin: i.dataset.origin, scale: 0, opacity: 0 }))
        gsap.set(links, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        gsap.set(heads, { opacity: 0, x: 0 })
        gsap.set(sparks, { svgOrigin: `${CX} 112`, scale: 0.4, opacity: 0 })
        gsap.set(doc, { svgOrigin: '209 150.5', scale: 0.6, opacity: 0 })
        gsap.set(cycle, { svgOrigin: '208 151.5', rotation: -120, opacity: 0 })
        gsap.set(hl, { fill: '#FCE3E2' })
        gsap.set(chip, { svgOrigin: '208.5 195.75', scale: 0.7, opacity: 0 })
        gsap.set(badge, { svgOrigin: '218.75 212', scale: 0, opacity: 0, rotation: 0 })
      }
      reset()

      const tl = gsap.timeline({
        repeat: loop ? -1 : 0,
        repeatDelay: 0.3,
        onRepeat: reset,
        onComplete: () => onCompleteRef.current?.(),
        defaults: { lazy: false },
      })

      // 1. halo, then CRM and ERP pop in and their rows fill
      tl.to(halo, { scale: 1, opacity: 1, duration: 0.9, ease: 'power2.out' }, 0)
      panels.forEach((p, i) => tl.to(p, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' }, 0.2 + i * 0.15))
      tl.to(rows, { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out', stagger: 0.08 }, 0.55)
      tl.to(fills, { scaleX: 1, duration: 0.35, ease: 'power2.out', stagger: 0.08 }, 0.7)
      tl.to(icons, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2)', stagger: 0.1 }, 1.1)

      // 2. the links reach toward each other, stop short and spark
      tl.to(links, { attr: { 'stroke-dashoffset': 0 }, duration: 0.6, ease: 'power1.inOut' }, 1.4)
      tl.to(heads, { opacity: 1, duration: 0.15 }, 1.9)
      tl.to(heads[0], { x: 1.5, duration: 0.08, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 2.0)
      tl.to(heads[1], { x: -1.5, duration: 0.08, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 2.0)
      ;[2.0, 3.7, 5.2].forEach((T) => {
        tl.fromTo(sparks, { scale: 0.4, opacity: 0 }, { scale: 1.15, opacity: 1, duration: 0.18, ease: 'power2.out', immediateRender: false }, T)
        tl.to(sparks, { scale: 1, opacity: 0.85, duration: 0.25, ease: 'power1.out' }, T + 0.18)
      })

      // 3. the order is rekeyed by hand: the arrows turn, the document bounces, the rows light up in turn
      tl.to(doc, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.8)' }, 2.5)
      tl.to(cycle, { opacity: 1, duration: 0.3 }, 2.6)
      tl.to(cycle, { rotation: 720, duration: 3.6, ease: 'power1.inOut' }, 2.6)
      ;[3.3, 4.5].forEach((T) => {
        tl.to(doc, { scale: 0.9, duration: 0.15, ease: 'power1.in' }, T)
        tl.to(doc, { scale: 1, duration: 0.3, ease: 'back.out(2.5)' }, T + 0.15)
        hl.forEach((h, i) => {
          tl.to(h, { fill: '#F9C9CC', duration: 0.2, yoyo: true, repeat: 1 }, T + i * 0.4)
        })
      })

      // 4. the AI chip arrives but cannot work: the error badge pops and shakes
      tl.to(chip, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.8)' }, 3.4)
      tl.to(badge, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2.6)' }, 3.9)
      ;[4.3, 5.6].forEach((T) => {
        tl.to(badge, { keyframes: [{ rotation: -14 }, { rotation: 12 }, { rotation: -8 }, { rotation: 0 }], duration: 0.45, ease: 'none' }, T)
      })

      // 5. fade out
      tl.to(scene, { opacity: 0, duration: 0.4, ease: 'power1.in' }, FADE_OUT)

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

  const g = (name) => `url(#${uid}-${name})`

  const panel = (x, label, icon) => (
    <g data-panel data-origin={`${x + 47} 123`}>
      <rect x={x} y="75" width="94" height="96" rx="6" fill="#FDFAFD" stroke={g('edge')} strokeWidth="0.8" />
      <text x={x + 9.5} y="92.6" fontSize="10.5" fontWeight="700" fill={PLUM} fontFamily="var(--font-sans)">
        {label}
      </text>
      {ROWS.map((r, i) => (
        <g key={r.y} data-row>
          <rect
            data-hl={r.hl ? '' : undefined}
            x={x + 8.5}
            y={r.y}
            width="76.5"
            height={r.h}
            rx="3.5"
            fill={r.hl ? '#FCE3E2' : '#FDFAFD'}
            stroke={r.hl ? 'none' : g('edge')}
            strokeWidth="0.6"
          />
          <circle cx={x + 16.5} cy={r.y + r.h / 2} r="2.2" fill={r.hl ? ORANGE : g(`dot${i}`)} />
          <rect
            data-fill
            data-origin={`${x + 25} ${r.y + r.h / 2}`}
            x={x + 25}
            y={r.y + r.h / 2 - 1.5}
            width={r.w}
            height="3"
            rx="1.5"
            fill="#fff"
            stroke="#A79DA8"
            strokeWidth="0.4"
          />
        </g>
      ))}
      {icon}
    </g>
  )

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg viewBox="0 0 428 244" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" role="img" aria-label="Disconnected CRM and ERP systems force people to rekey orders, leaving AI unable to work">
        <defs>
          <linearGradient id={`${uid}-edge`} x1="0" y1="0.35" x2="1" y2="0.65">
            <stop stopColor="#4E1951" />
            <stop offset="0.4" stopColor={PURPLE} stopOpacity="0.85" />
            <stop offset="0.75" stopColor={MAGENTA} stopOpacity="0.75" />
            <stop offset="1" stopColor={ORANGE} stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id={`${uid}-brand`} x1="0" y1="0.3" x2="1" y2="0.7">
            <stop stopColor={PURPLE} />
            <stop offset="0.6" stopColor={MAGENTA} />
            <stop offset="1" stopColor={ORANGE} />
          </linearGradient>
          {[1, 2].map((i) => (
            <linearGradient key={i} id={`${uid}-dot${i}`} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor={PURPLE} />
              <stop offset="1" stopColor={MAGENTA} />
            </linearGradient>
          ))}
          <linearGradient id={`${uid}-person`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor={PURPLE} />
            <stop offset="0.65" stopColor={MAGENTA} />
            <stop offset="1" stopColor={ORANGE} />
          </linearGradient>
          <linearGradient id={`${uid}-arcL`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor={ORANGE} />
            <stop offset="1" stopColor={MAGENTA} />
          </linearGradient>
          <linearGradient id={`${uid}-arcR`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor={MAGENTA} />
            <stop offset="1" stopColor={ORANGE} />
          </linearGradient>
          <linearGradient id={`${uid}-inner`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#F6C6C9" />
            <stop offset="0.45" stopColor="#F9D9DD" />
            <stop offset="1" stopColor="#FAEDF2" />
          </linearGradient>
          {LINKS.map((d, i) => (
            <mask key={d} id={`${uid}-link${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width="428" height="244">
              <path data-link d={d} stroke="#fff" strokeWidth="6" fill="none" pathLength={1} />
            </mask>
          ))}
        </defs>

        <g data-scene>
          {/* concentric soft circles behind everything */}
          <g data-halo>
            <circle cx="208.5" cy="155.6" r="148.6" fill="#FAEDF6" />
            <circle cx="208.5" cy="155.6" r="118.2" fill={g('inner')} />
          </g>

          {/* the panels, links and AI chip sit LIFT units higher so they're centred in the card; the halo stays put
              (it runs past the bottom edge, so moving it would show its cut-off base) */}
          <g transform={`translate(0 ${-LIFT})`}>

          {/* dashed links that stop short of each other */}
          {LINKS.map((d, i) => (
            <path key={d} d={d} mask={`url(#${uid}-link${i})`} stroke="#B9849F" strokeWidth="0.75" strokeDasharray="2.5 2" />
          ))}
          <path data-head d="M199 114 L202.5 117.5 L199 121" stroke={ORANGE} strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
          <path data-head d="M218 114 L214.5 117.5 L218 121" stroke={ORANGE} strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
          <g data-sparks stroke={ORANGE} strokeWidth="0.9" strokeLinecap="round">
            {SPARKS.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          {panel(
            77.5,
            'CRM',
            <g data-icon data-origin="156.25 157.5" fill={g('person')}>
              <circle cx="156.25" cy="154.4" r="3" />
              <path d="M150.25 164.2 V162.6 C150.25 160.4 151.9 158.8 154.1 158.8 H158.4 C160.6 158.8 162.25 160.4 162.25 162.6 V164.2 Z" />
            </g>
          )}
          {panel(
            246.5,
            'ERP',
            <g data-icon data-origin="323.75 157">
              <path d="M317.5 159.2 L323.75 162.6 L330 159.2" stroke={ORANGE} strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M317.5 156 L323.75 159.4 L330 156" stroke={MAGENTA} strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M323.75 149.6 L330 153 L323.75 156.4 L317.5 153 Z" fill={PURPLE} />
            </g>
          )}

          {/* the order, rekeyed by hand */}
          <g data-cycle strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M192 160 A18 18 0 0 1 195 139" stroke={g('arcL')} />
            <path d="M192.05 139.57 L195 139 L194.53 141.96" stroke={ORANGE} />
            <path d="M224 143 A18 18 0 0 1 221 164" stroke={g('arcR')} />
            <path d="M223.95 163.43 L221 164 L221.47 161.04" stroke={ORANGE} />
          </g>
          <g data-doc>
            <path d="M200.5 138 H212 L218 144 V163 H200.5 Z" fill="#fff" stroke={g('brand')} strokeWidth="0.8" strokeLinejoin="round" />
            <path d="M212 138 V144 H218" stroke={g('brand')} strokeWidth="0.8" strokeLinejoin="round" />
            <path d="M203.6 148 H205.1 L206.5 153.4 H211.6 L212.7 149.6 H205.7" stroke={MAGENTA} strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="207.3" cy="155.6" r="0.95" fill={PURPLE} />
            <circle cx="210.9" cy="155.6" r="0.95" fill={PURPLE} />
          </g>

          {/* AI chip with its error badge */}
          <g data-chip>
            <rect x="191.25" y="179.25" width="34.5" height="33" rx="6" fill="#FDFAFD" stroke={g('edge')} strokeWidth="0.8" />
            <g stroke={PURPLE} strokeWidth="0.6" strokeLinecap="round">
              {[-3.9, -1.3, 1.3, 3.9].map((o) => (
                <g key={o}>
                  <path d={`M${208.5 + o} 187.5 V189.5 M${208.5 + o} 202 V204`} />
                  <path d={`M200.25 ${195.75 + o} H202.25 M214.75 ${195.75 + o} H216.75`} />
                </g>
              ))}
            </g>
            <rect x="202.25" y="189.5" width="12.5" height="12.5" rx="1.8" fill={g('brand')} />
            <text x="208.5" y="197.8" textAnchor="middle" fontSize="5.4" fontWeight="700" fill="#fff" fontFamily="var(--font-sans)">
              AI
            </text>
          </g>
          <g data-badge>
            <circle cx="218.75" cy="212" r="5.5" fill="#fff" stroke={g('dot1')} strokeWidth="0.8" />
            <path d="M216.75 210 L220.75 214 M220.75 210 L216.75 214" stroke={MAGENTA} strokeWidth="0.9" strokeLinecap="round" />
          </g>
          </g>
        </g>
      </svg>
    </div>
  )
}
