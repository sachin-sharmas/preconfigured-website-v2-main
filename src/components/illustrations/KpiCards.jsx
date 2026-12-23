'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * KpiCards — the "Outcomes, not token counts" card (home showcase).
 * Artwork: Figma v2 frame 2583:5809 "results_metrics_brand_sharp_bars 1" (427×244, the SVG's own
 * space): three mist cards with a faint magenta outline, plum titles, the value in orange / magenta /
 * orange with a down / down / up arrow, and 9–10 rounded bars fading from peach to magenta with a
 * purple last bar.
 * Motion: rebuilt frame by frame from the reference video "NEW 5/New/3_1.mp4" (1920×1104, 30fps,
 * 7.0s). The clip opens on its finished state, resets at 0.60 and builds from 0.90; here the loop
 * starts at that build (T = video time − 0.90), so the card never sits empty on first view:
 *
 *  T 0.00  values fade in (0.4s) and count up at a steady rate to 30% / 85% / 12 pts over 2.5s; the
 *          arrow drops in small and grows to full size, fades at 1.05 and drops in again at 1.25
 *  T 0.00  the bars grow one by one, left → right, 0.2s apart (the last one starts at 1.6 / 1.8)
 *  T 2.50  finished; holds
 *  T 6.70  reset: the arrows shrink away (6.70), the values fade and all bars sink together (6.73–6.98)
 *  T 7.00  loop
 * The cards and their titles stay on screen the whole time, as in the clip.
 *
 * Props: className, loop (default true), outlined (default true: the thin pink card border), seek (dev only: pause the timeline at this second), onComplete
 */

const FONT = 'var(--font-sans)'
const CARD_Y = 47
const CARD_W = 129.9
const CARD_H = 149.67
export const COUNT = 2.5
export const BAR_STEP = 0.2 // seconds between one bar starting and the next
export const LAST_BAR = ['#690375', 0.97] // the purple closing bar

// bars: [x, top, width, height, colour]
export const CARDS = [
  {
    id: 'cost', x: 10.65, tx: 20, ty: 69.75, title: 'Cost per case', value: 30, suffix: '%', color: '#E84C20', up: false, vy: 98.65,
    bars: [
      [20, 132, 8.47, 54.6, '#F4893B'], [32.47, 138.59, 8.47, 48.01, '#EF8048'], [44.95, 142.36, 8.47, 44.24, '#E97755'],
      [57.41, 148.95, 9.41, 37.65, '#E46E62'], [70.83, 151.77, 8.47, 34.83, '#DF646E'], [83.3, 158.36, 9.41, 28.24, '#DA5B7B'],
      [96.71, 161.18, 8.47, 25.42, '#D45288'], [109.19, 163.07, 8.47, 23.53, '#CF4995'], [121.66, 161.18, 8.47, 25.42, null],
    ],
  },
  {
    id: 'quote', x: 148.55, tx: 158, ty: 69.75, title: 'Quote turnaround', value: 85, suffix: '%', color: '#CB429F', up: false, vy: 98.65,
    bars: [
      [158, 132, 8.47, 54.6, '#F4893B'], [169.3, 142.32, 8.47, 44.24, '#EF8146'], [180.59, 148.91, 8.47, 37.65, '#EB7952'],
      [191.88, 158.32, 8.47, 28.24, '#E6715D'], [203.18, 163.96, 8.47, 22.59, '#E26968'], [214.48, 167.73, 8.47, 18.83, '#DD6173'],
      [225.77, 170.6, 8.47, 16, '#D8597E'], [237.07, 174.32, 8.47, 12.24, '#D4518A'], [248.37, 174.36, 8.47, 12.24, '#CF4995'],
      [259.66, 170.55, 8.47, 16, null],
    ],
  },
  {
    id: 'fix', x: 286.45, tx: 297.16, ty: 70.09, title: 'First time fix', value: 12, suffix: ' pts', color: '#E84C20', up: true, vy: 98.99,
    bars: [
      [297.16, 177.53, 8.47, 13.18, '#F4893B'], [308.45, 172.82, 8.47, 17.88, '#EF8146'], [319.75, 168.12, 8.47, 22.59, '#EB7952'],
      [331.05, 163.41, 8.47, 27.3, '#E6715D'], [342.34, 158.7, 8.47, 32, '#E26968'], [352.7, 153.06, 8.47, 37.65, '#DD6173'],
      [363.99, 148.35, 8.47, 42.36, '#D8597E'], [375.29, 142.7, 8.47, 48.01, '#D4518A'], [386.59, 138, 8.47, 52.71, '#CF4995'],
      [397.88, 132.35, 8.47, 58.36, null],
    ],
  },
]

// the 11.4×15.5 arrow (shaft + chevron), drawn pointing down; `up` flips it
export const ARROW_D = 'M5.697 0V15.537M0 9.84L5.697 15.537L11.393 9.84'

/**
 * The KPI cards' timeline (shared with the stacked KpiStack): values fade in and count up, arrows drop in twice,
 * bars grow one by one, then everything resets at 6.7s. Needs `[data-card=<id>]` groups holding `[data-value]`,
 * `[data-number]`, `[data-arrow data-origin]` and `[data-bar data-origin]`.
 */
export function buildKpiTimeline(q, { loop = true, onComplete } = {}) {
  const cards = CARDS.map((c) => {
    const el = q(`[data-card="${c.id}"]`)[0]
    return {
      c,
      value: el.querySelector('[data-value]'),
      number: el.querySelector('[data-number]'),
      arrow: el.querySelector('[data-arrow]'),
      bars: [...el.querySelectorAll('[data-bar]')],
      counter: { v: 0 },
    }
  })

  const show = (card) => {
    card.number.textContent = `${Math.round(card.counter.v)}${card.c.suffix}`
  }

  const reset = () => {
    cards.forEach((card) => {
      card.counter.v = 0
      show(card)
      gsap.set(card.value, { opacity: 0 })
      gsap.set(card.arrow, { opacity: 0, y: -6, scale: 0.4, svgOrigin: card.arrow.dataset.origin })
      card.bars.forEach((b) => gsap.set(b, { scaleY: 0, svgOrigin: b.dataset.origin }))
    })
  }
  reset()

  // lazy: false → every tween writes to the DOM on the tick it starts, so seeking is exact
  const tl = gsap.timeline({
    repeat: loop ? -1 : 0,
    onRepeat: reset,
    onComplete,
    defaults: { lazy: false },
  })

  cards.forEach((card) => {
    // 1. value + arrow in, counting at a steady rate
    tl.to(card.value, { opacity: 1, duration: 0.4, ease: 'power1.out' }, 0)
    tl.to(card.counter, { v: card.c.value, duration: COUNT, ease: 'none', onUpdate: () => show(card) }, 0)
    // the arrow drops in small and grows to full size, twice while the value counts (as in the clip)
    tl.to(card.arrow, { opacity: 1, duration: 0.1, ease: 'none' }, 0)
    tl.to(card.arrow, { y: 0, scale: 1, duration: 0.5, ease: 'power1.out' }, 0)
    tl.to(card.arrow, { opacity: 0, duration: 0.1, ease: 'none' }, 1.05)
    tl.set(card.arrow, { y: -6, scale: 0.4 }, 1.2)
    tl.to(card.arrow, { opacity: 1, duration: 0.1, ease: 'none' }, 1.25)
    tl.to(card.arrow, { y: 0, scale: 1, duration: 0.5, ease: 'power1.out' }, 1.25)

    // 2. bars, one by one
    card.bars.forEach((b, i) => tl.to(b, { scaleY: 1, duration: 0.25, ease: 'power2.out' }, i * BAR_STEP))

    // 3. reset
    tl.to(card.arrow, { scale: 0, duration: 0.1, ease: 'power1.in' }, 6.7)
    tl.to(card.value, { opacity: 0, duration: 0.22, ease: 'power1.inOut' }, 6.75)
    tl.to(card.bars, { scaleY: 0, duration: 0.27, ease: 'power2.inOut' }, 6.68)
  })
  tl.to({}, { duration: 0.02 }, 6.98) // pad the loop to the clip's 7.0s
  return tl
}

export default function KpiCards({ className = '', loop = true, outlined = true, seek, onComplete }) {
  const rootRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const tl = buildKpiTimeline(q, { loop, onComplete: () => onCompleteRef.current?.() })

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
      <svg viewBox="0 0 427 244" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" role="img" aria-label="KPI cards: cost per case down 30%, quote turnaround down 85%, first time fix up 12 points">
        <defs>
          {CARDS.map((c) =>
            c.bars.map(([, , , , color], i) =>
              color ? (
                <linearGradient key={`${c.id}-${i}`} id={`kpi-bar-${c.id}-${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor={color} stopOpacity="0.43" />
                  <stop offset="0.65" stopColor={color} stopOpacity="0.25" />
                  <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.15" />
                </linearGradient>
              ) : (
                <linearGradient key={`${c.id}-${i}`} id={`kpi-bar-${c.id}-${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0.25" stopColor={LAST_BAR[0]} stopOpacity={LAST_BAR[1]} />
                  <stop offset="0.54" stopColor="#A1278D" stopOpacity="0.7" />
                  <stop offset="0.71" stopColor="#CB429F" stopOpacity="0.49" />
                  <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.15" />
                </linearGradient>
              ),
            ),
          )}
        </defs>

        {CARDS.map((c) => (
          <g key={c.id} data-card={c.id}>
            <rect x={c.x} y={CARD_Y} width={CARD_W} height={CARD_H} rx="8.6" fill="#F9F7FA" stroke={outlined ? '#CB429F' : 'none'} strokeOpacity="0.27" strokeWidth="0.44" />
            <text x={c.tx} y={c.ty} fontSize="13.18" fill="#2C0E37" fontFamily={FONT}>
              {c.title}
            </text>
            <g data-value>
              <g data-arrow data-origin={`${c.tx + 5.7} ${c.vy - 8.4}`}>
                <path
                  d={ARROW_D}
                  transform={c.up ? `translate(${c.tx + 11.393} ${c.vy - 0.65}) rotate(180)` : `translate(${c.tx} ${c.vy - 16.19})`}
                  stroke={c.color}
                  strokeWidth="1.81"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <text data-number x={c.tx + 17.66} y={c.vy} fontSize="22.59" fontWeight="600" fill={c.color} fontFamily={FONT}>
                {c.value}
                {c.suffix}
              </text>
            </g>
            {c.bars.map(([x, y, w, h], i) => (
              <rect key={i} data-bar data-origin={`${x + w / 2} ${y + h}`} x={x} y={y} width={w} height={h} rx="1.88" fill={`url(#kpi-bar-${c.id}-${i})`} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}
