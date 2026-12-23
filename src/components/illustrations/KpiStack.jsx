'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { CARDS, ARROW_D, LAST_BAR, buildKpiTimeline } from '@/components/illustrations/KpiCards.jsx'

/**
 * KpiStack — the tall "Outcomes, not token counts" card of the home option 2 showcase (Figma 3543:1447
 * "G two stacked beside one tall card"): the three KPI cards of KpiCards stacked one above the other in a
 * 580×657 space, each with a larger title and value and its bars spread across the card's width (the bar
 * heights keep KpiCards' proportions, scaled so each card's tallest bar fills the chart area).
 * Same data, colours and timeline as KpiCards (buildKpiTimeline): values count up, arrows drop in, bars grow
 * one by one, reset and loop every 7s.
 *
 * Props: className, loop (default true), seek (dev only: pause the timeline at this second), onComplete
 */
const FONT = 'var(--font-sans)'
const W = 580 // the shape of the tall card's free area at full width, so the stack fills it edge to edge
const H = 657
const PAD = 0 // around the stack (the page sets the real inset)
const GAP = 12 // between cards
const CARD_W = W - PAD * 2
const CARD_H = (H - PAD * 2 - GAP * 2) / 3
const INSET = 20 // inside a card
const CHART_TOP = 92 // from the card's top
const CHART_BOTTOM = 18 // from the card's bottom
const BAR_GAP = 7

// stacked geometry from the KpiCards data
const STACK = CARDS.map((c, i) => {
  const x = PAD
  const y = PAD + i * (CARD_H + GAP)
  const chartH = CARD_H - CHART_TOP - CHART_BOTTOM
  const base = y + CARD_H - CHART_BOTTOM
  const n = c.bars.length
  const bw = (CARD_W - INSET * 2 - BAR_GAP * (n - 1)) / n
  const max = Math.max(...c.bars.map((b) => b[3]))
  const bars = c.bars.map(([, , , h, color], j) => {
    const bh = (h / max) * chartH
    return { x: x + INSET + j * (bw + BAR_GAP), y: base - bh, w: bw, h: bh, color }
  })
  return { ...c, x, y, tx: x + INSET, ty: y + 34, vy: y + 72, bars }
})

export default function KpiStack({ className = '', loop = true, seek, onComplete }) {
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

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" role="img" aria-label="KPI cards: cost per case down 30%, quote turnaround down 85%, first time fix up 12 points">
        <defs>
          {STACK.map((c) =>
            c.bars.map((b, i) =>
              b.color ? (
                <linearGradient key={`${c.id}-${i}`} id={`kpis-bar-${c.id}-${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor={b.color} stopOpacity="0.43" />
                  <stop offset="0.65" stopColor={b.color} stopOpacity="0.25" />
                  <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.15" />
                </linearGradient>
              ) : (
                <linearGradient key={`${c.id}-${i}`} id={`kpis-bar-${c.id}-${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0.25" stopColor={LAST_BAR[0]} stopOpacity={LAST_BAR[1]} />
                  <stop offset="0.54" stopColor="#A1278D" stopOpacity="0.7" />
                  <stop offset="0.71" stopColor="#CB429F" stopOpacity="0.49" />
                  <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.15" />
                </linearGradient>
              ),
            ),
          )}
        </defs>

        {STACK.map((c) => (
          <g key={c.id} data-card={c.id}>
            <rect x={c.x} y={c.y} width={CARD_W} height={CARD_H} rx="8.6" fill="#F9F7FA" />
            <text x={c.tx} y={c.ty} fontSize="15" fill="#2C0E37" fontFamily={FONT}>
              {c.title}
            </text>
            <g data-value>
              {/* the KpiCards arrow at 1.5×, its tip level with the number's baseline */}
              <g data-arrow data-origin={`${c.tx + 8.5} ${c.vy - 12}`}>
                <path
                  d={ARROW_D}
                  transform={c.up ? `translate(${c.tx + 17.1} ${c.vy - 1}) scale(1.5) rotate(180)` : `translate(${c.tx} ${c.vy - 24.3}) scale(1.5)`}
                  stroke={c.color}
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <text data-number x={c.tx + 26} y={c.vy} fontSize="34" fontWeight="600" fill={c.color} fontFamily={FONT}>
                {c.value}
                {c.suffix}
              </text>
            </g>
            {c.bars.map((b, i) => (
              <rect key={i} data-bar data-origin={`${b.x + b.w / 2} ${b.y + b.h}`} x={b.x} y={b.y} width={b.w} height={b.h} rx="2.5" fill={`url(#kpis-bar-${c.id}-${i})`} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}
