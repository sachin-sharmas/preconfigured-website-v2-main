'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * AiHubDiagram — the first "AI demands a new playbook" card (Figma 426×244), animated with GSAP in
 * the same way as the home page illustrations (≈8s loop, fades out and restarts).
 * Four system boxes (Sales, Finance, Service, Operations) curve into four small nodes around the sage
 * "AI" disc; colours are the shared illustration palette (#690375 blue, #CB429F sage, #E84C20 coral).
 *
 *  0.15  AI disc pops in, its solid ring draws and the dashed ring fades in
 *  0.80  boxes pop in one by one (0.14s apart), labels a beat later
 *  1.60  links draw from each box to its node (port dot first), node ring draws, coral dot pops
 *  3.20  highlights 1s apart: a bold segment travels along each box's link to the hub while its
 *        label goes bold (no halos or tints)
 *  7.40  everything fades out; the loop restarts at 8.0
 *
 * Props: className, loop (default true), seek (dev only: pause the timeline at this second), onComplete
 */
const BOX_W = 98
const BOX_H = 40
const HUB = { cx: 215, cy: 122 }
const BOXES = [
  { label: 'Sales', x: 37, y: 43, port: 'right' },
  { label: 'Finance', x: 295, y: 43, port: 'left' },
  { label: 'Service', x: 37, y: 161, port: 'right' },
  { label: 'Operations', x: 295, y: 161, port: 'left' },
]
const NODES = [
  { x: 188, y: 80 },
  { x: 242, y: 80 },
  { x: 188, y: 165 },
  { x: 242, y: 165 },
]
const BLUE = '#690375'
const LINK = 'rgba(88,135,210,0.22)'
const SAGE = '#CB429F'
const CORAL = '#E84C20'
const FADE_OUT = 7.4
const TRAVEL_DASH = 0.35

const linkPath = (b, n) => {
  const px = b.port === 'right' ? b.x + BOX_W : b.x
  const py = b.y + BOX_H / 2
  const dir = b.port === 'right' ? 1 : -1
  return `M${px} ${py} C${px + 28 * dir} ${py}, ${n.x - 26 * dir} ${n.y}, ${n.x} ${n.y}`
}

export default function AiHubDiagram({ className = '', loop = true, seek, onComplete }) {
  const rootRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const scene = q('[data-scene]')
      const hub = q('[data-hub]')[0]
      const hubRing = q('[data-hub-ring]')[0]
      const hubDotted = q('[data-hub-dotted]')[0]
      const hubText = q('[data-hub-text]')[0]
      const items = BOXES.map((_, i) => {
        const el = q(`[data-item="${i}"]`)[0]
        return {
          box: el.querySelector('[data-box]'),
          label: el.querySelector('[data-label]'),
          port: el.querySelector('[data-port]'),
          link: el.querySelector('[data-link]'),
          traveler: el.querySelector('[data-traveler]'),
          nodeDotted: el.querySelector('[data-node-dotted]'),
          nodeRing: el.querySelector('[data-node-ring]'),
          nodeDot: el.querySelector('[data-node-dot]'),
        }
      })

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        gsap.set(hub, { svgOrigin: `${HUB.cx} ${HUB.cy}`, scale: 0, opacity: 0 })
        gsap.set(hubText, { opacity: 0 })
        gsap.set(hubRing, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        gsap.set(hubDotted, { opacity: 0 })
        items.forEach((it) => {
          gsap.set(it.box, { svgOrigin: it.box.dataset.origin, scale: 0.6, opacity: 0 })
          gsap.set(it.label, { opacity: 0, fontWeight: 500 })
          gsap.set(it.port, { svgOrigin: it.port.dataset.origin, scale: 0, opacity: 0 })
          gsap.set(it.link, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
          gsap.set(it.traveler, { attr: { 'stroke-dasharray': `${TRAVEL_DASH} 1`, 'stroke-dashoffset': TRAVEL_DASH } })
          gsap.set(it.nodeDotted, { opacity: 0 })
          gsap.set(it.nodeRing, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
          gsap.set(it.nodeDot, { svgOrigin: it.nodeDot.dataset.origin, scale: 0, opacity: 0 })
        })
      }
      reset()

      // dotted rings drift the whole time (independent of the main timeline)
      gsap.to(hubDotted, { attr: { 'stroke-dashoffset': -5.5 }, duration: 1.6, repeat: -1, ease: 'none' })
      gsap.to(q('[data-node-dotted]'), { attr: { 'stroke-dashoffset': 2.8 }, duration: 1.2, repeat: -1, ease: 'none' })

      const tl = gsap.timeline({
        repeat: loop ? -1 : 0,
        repeatDelay: 0.2,
        onRepeat: reset,
        onComplete: () => onCompleteRef.current?.(), // fires after the fade-out when loop is false
        defaults: { lazy: false },
      })

      // 1. hub
      tl.to(hub, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2)' }, 0.15)
      tl.to(hubText, { opacity: 1, duration: 0.2 }, 0.35)
      tl.to(hubRing, { attr: { 'stroke-dashoffset': 0 }, duration: 0.5, ease: 'power1.inOut' }, 0.3)
      tl.to(hubDotted, { opacity: 1, duration: 0.3 }, 0.55)

      // 2. boxes pop in
      items.forEach((it, i) => {
        tl.to(it.box, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2)' }, 0.8 + i * 0.14)
        tl.to(it.label, { opacity: 1, duration: 0.2 }, 0.95 + i * 0.14)
      })

      // 3. links + nodes
      items.forEach((it, i) => {
        const t = 1.6 + i * 0.22
        tl.to(it.port, { scale: 1, opacity: 1, duration: 0.2, ease: 'back.out(2.5)' }, t)
        tl.to(it.link, { attr: { 'stroke-dashoffset': 0 }, duration: 0.35, ease: 'none' }, t + 0.05)
        tl.to(it.nodeRing, { attr: { 'stroke-dashoffset': 0 }, duration: 0.25, ease: 'none' }, t + 0.35)
        tl.to(it.nodeDotted, { opacity: 1, duration: 0.15 }, t + 0.5)
        tl.to(it.nodeDot, { scale: 1, opacity: 1, duration: 0.25, ease: 'back.out(2.5)' }, t + 0.5)
      })

      // 4. highlights: each box in turn sends a pulse along its link into the hub
      items.forEach((it, i) => {
        const T = 3.2 + i * 1.0
        tl.set(it.label, { fontWeight: 600 }, T)
        tl.fromTo(
          it.traveler,
          { attr: { 'stroke-dashoffset': TRAVEL_DASH } },
          { attr: { 'stroke-dashoffset': -1 }, duration: 0.6, ease: 'power1.inOut', immediateRender: false },
          T + 0.1,
        )
        tl.set(it.label, { fontWeight: 500 }, T + 0.75)
      })

      // 5. fade out
      tl.to(scene, { opacity: 0, duration: 0.45, ease: 'power1.in' }, FADE_OUT)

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
      <svg viewBox="0 0 426 244" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full max-sm:scale-[1.15]" role="img" aria-label="AI connecting Sales, Finance, Service and Operations">
        <g data-scene>
          {BOXES.map((b, i) => {
            const n = NODES[i]
            const px = b.port === 'right' ? b.x + BOX_W : b.x
            const py = b.y + BOX_H / 2
            const d = linkPath(b, n)
            return (
              <g key={b.label} data-item={i}>
                <path data-link d={d} stroke={LINK} strokeWidth="1" pathLength={1} />
                <path data-traveler d={d} stroke={BLUE} strokeWidth="1.6" strokeLinecap="round" pathLength={1} />
                <g data-box data-origin={`${b.x + BOX_W / 2} ${b.y + BOX_H / 2}`}>
                  <rect x={b.x} y={b.y} width={BOX_W} height={BOX_H} rx="6" fill="#fff" stroke={BLUE} strokeWidth="0.75" />
                  <text data-label x={b.x + BOX_W / 2} y={b.y + BOX_H / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="500" fill="#0F172A" fontFamily="var(--font-sans)">
                    {b.label}
                  </text>
                </g>
                <circle data-port data-origin={`${px} ${py}`} cx={px} cy={py} r="4" fill={CORAL} />
                <circle data-node-dotted cx={n.x} cy={n.y} r="8.5" stroke={SAGE} strokeWidth="0.6" strokeDasharray="1.2 1.6" />
                <circle data-node-ring cx={n.x} cy={n.y} r="6" fill="#F9F7FA" stroke={BLUE} strokeWidth="0.6" pathLength={1} />
                <circle data-node-dot data-origin={`${n.x} ${n.y}`} cx={n.x} cy={n.y} r="2.4" fill={CORAL} />
              </g>
            )
          })}

          {/* AI hub */}
          <circle data-hub-dotted cx={HUB.cx} cy={HUB.cy} r="43" stroke={SAGE} strokeWidth="1" strokeDasharray="2.5 3" />
          <circle data-hub-ring cx={HUB.cx} cy={HUB.cy} r="36.5" stroke={LINK} strokeWidth="1.2" pathLength={1} />
          <g data-hub>
            <circle cx={HUB.cx} cy={HUB.cy} r="31" fill={SAGE} />
          </g>
          <text data-hub-text x={HUB.cx} y={HUB.cy + 5} textAnchor="middle" fontSize="13" fontWeight="400" fill="#111111" fontFamily="var(--font-sans)">
            AI
          </text>
        </g>
      </svg>
    </div>
  )
}
