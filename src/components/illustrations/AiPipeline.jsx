'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { REPEAT_DELAY, fadeAt, playInView, rowDelay } from './loopInRow.js'

/**
 * AiPipeline — the first "Built by experts…" card on the About page (Figma 3009:2335, 426×244), animated with
 * GSAP like the playbook cards (≈6.2s loop, fades out and restarts). Geometry from the Figma SVG export: three
 * soft discs behind (orange left / right, magenta middle), a "Build" window (42.5,80 80.7×58.7) with the code
 * brackets, an "AI model" box (176.3,72.7 73.3×73.3) holding the gradient chip, a "Deploy" window
 * (302.8,80 80.7×58.7) with a tick; dashed connectors between them pass through ringed orange dots
 * (144.25,109.33) and (272.69,109.37) and end in small gradient arrowheads; labels at y 171. No caption.
 *
 *  0.00  the three discs swell in
 *  0.20  the three boxes pop in left to right, their contents follow
 *  1.20  the connectors draw, the dots pop as they pass, the arrowheads appear
 *  2.00  the labels fade in
 *  2.80  cycles 1.3s apart: a build travels connector one, the chip blinks, then connector two to Deploy
 *  5.60  everything fades out; the loop restarts at 5.9
 *
 * Props: className, loop (default true), period / delay (loop length and start offset, see loopInRow.js), seek (dev only: pause the timeline at this second), onComplete
 */
const BLUE = '#690375'
const CORAL = '#E84C20'
const BRAND_STOPS = (
  <>
    <stop offset="0.05" stopColor="#690375" />
    <stop offset="0.6" stopColor="#CB429F" />
    <stop offset="1" stopColor="#E84C20" />
  </>
)
const Y = 109.33
const ARROWS = [`M123.17 ${Y} H176.34`, `M249.67 ${Y} H302.83`]
// boxes: outline rect (the Figma stroke is 1px inside the box) and an optional title-bar rule
const BOXES = [
  { id: 'build', x: 42.51, y: 80, w: 80.66, h: 58.66, bar: true },
  { id: 'model', x: 176.34, y: 72.66, w: 73.33, h: 73.33 },
  { id: 'deploy', x: 302.83, y: 80, w: 80.66, h: 58.66, bar: true },
]
const LABELS = [
  ['Build', 81.9],
  ['AI model', 211.8],
  ['Deploy', 343.2],
]
// dashed connectors that "draw": a solid copy inside a mask does the drawing (GSAP animates the mask path's
// dash offset) and reveals the dashed path underneath, so the dashes survive the animation

export default function AiPipeline({ className = '', loop = true, seek, period = 6.3, delay = 0, onComplete }) {
  const rootRef = useRef(null)
  const uid = useId().replace(/:/g, '')
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete
  const id = (name) => `${uid}-${name}`
  const url = (name) => `url(#${id(name)})`

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const scene = q('[data-scene]')
      const discs = q('[data-disc]')
      const boxes = q('[data-box]')
      const details = q('[data-detail]')
      const arrows = q('[data-arrow]')
      const heads = q('[data-head]')
      const dots = q('[data-dot]')
      const travelers = q('[data-traveler]')
      const chip = q('[data-chip]')[0]
      const labels = q('[data-label]')

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        discs.forEach((d) => gsap.set(d, { svgOrigin: d.dataset.origin, scale: 0.7, opacity: 0 }))
        boxes.forEach((b) => gsap.set(b, { svgOrigin: b.dataset.origin, scale: 0.8, opacity: 0 }))
        gsap.set(details, { opacity: 0 })
        gsap.set(arrows, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        gsap.set(heads, { opacity: 0 })
        dots.forEach((d) => gsap.set(d, { svgOrigin: d.dataset.origin, scale: 0, opacity: 0 }))
        gsap.set(travelers, { attr: { 'stroke-dasharray': '0.3 1', 'stroke-dashoffset': 0.3 } })
        gsap.set(chip, { svgOrigin: '213 109.33', scale: 1 })
        gsap.set(labels, { opacity: 0 })
      }
      reset()

      const tl = gsap.timeline({
        paused: true,
        repeat: loop ? -1 : 0,
        delay: seek == null ? rowDelay(delay) : 0,
        repeatDelay: REPEAT_DELAY,
        onRepeat: reset,
        onComplete: () => onCompleteRef.current?.(),
        defaults: { lazy: false },
      })

      // 0. discs
      tl.to(discs, { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out', stagger: 0.12 }, 0)

      // 1. boxes + contents
      boxes.forEach((b, i) => tl.to(b, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.6)' }, 0.2 + i * 0.2))
      tl.to(details, { opacity: 1, duration: 0.3, stagger: 0.06 }, 0.6)

      // 2. connectors + dots
      arrows.forEach((a, i) => {
        tl.to(a, { attr: { 'stroke-dashoffset': 0 }, duration: 0.45, ease: 'power1.inOut' }, 1.2 + i * 0.3)
        tl.to(dots[i], { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2)' }, 1.3 + i * 0.3)
        tl.to(heads[i], { opacity: 1, duration: 0.15 }, 1.55 + i * 0.3)
      })

      // 3. labels
      tl.to(labels, { opacity: 1, duration: 0.3, stagger: 0.08 }, 2.0)

      // 4. builds flow through: connector one, the chip blinks, connector two
      ;[2.8, 4.1].forEach((T) => {
        tl.fromTo(travelers[0], { attr: { 'stroke-dashoffset': 0.3 } }, { attr: { 'stroke-dashoffset': -1 }, duration: 0.45, ease: 'power1.inOut', immediateRender: false }, T)
        tl.to(chip, { scale: 1.08, duration: 0.15, ease: 'power1.out' }, T + 0.4)
        tl.to(chip, { scale: 1, duration: 0.25, ease: 'power1.inOut' }, T + 0.55)
        tl.fromTo(travelers[1], { attr: { 'stroke-dashoffset': 0.3 } }, { attr: { 'stroke-dashoffset': -1 }, duration: 0.45, ease: 'power1.inOut', immediateRender: false }, T + 0.6)
      })

      // 5. fade out
      tl.to(scene, { opacity: 0, duration: 0.4, ease: 'power1.in' }, fadeAt(period))

      if (seek != null) {
        tl.pause(seek, false)
        gsap.ticker.tick()
      }

      // runs only while the card is on screen, so the first loop starts from the default frame when it appears
      if (seek == null) return playInView(tl, root)
    }, root)

    return () => ctx.revert()
  }, [loop, seek, period, delay])

  const dot = (cx, cy) => (
    <g data-dot data-origin={`${cx} ${cy}`}>
      <circle cx={cx} cy={cy} r="8.35" fill="#F7F7F7" />
      <circle cx={cx} cy={cy} r="8.35" stroke={BLUE} strokeWidth="0.6" strokeDasharray="2.2 1.08" />
      <circle cx={cx} cy={cy} r="4.5" fill={CORAL} />
    </g>
  )

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg viewBox="0 0 426 244" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full max-sm:scale-[1.15]" role="img" aria-label="Build, AI model, deploy">
        <defs>
          <linearGradient id={id('discL')} x1="53.84" y1="80.05" x2="173.83" y2="150.99" gradientUnits="userSpaceOnUse">
            <stop offset="0.061" stopColor="#F04C2E" stopOpacity="0.65" />
            <stop offset="0.283" stopColor="#F04C2E" stopOpacity="0.34" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.19" />
          </linearGradient>
          <linearGradient id={id('discR')} x1="367.63" y1="159.48" x2="270.09" y2="59.9" gradientUnits="userSpaceOnUse">
            <stop offset="0.061" stopColor="#F04C2E" stopOpacity="0.65" />
            <stop offset="0.283" stopColor="#F04C2E" stopOpacity="0.34" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.19" />
          </linearGradient>
          <linearGradient id={id('discM')} x1="162.77" y1="63.94" x2="256.49" y2="148.75" gradientUnits="userSpaceOnUse">
            <stop stopColor="#CF4995" stopOpacity="0.43" />
            <stop offset="0.366" stopColor="#CF4995" stopOpacity="0.25" />
            <stop offset="1" stopColor="#F9F7FA" stopOpacity="0.15" />
          </linearGradient>
          {/* horizontal paths have a zero-height box, so their gradient must be in user space */}
          <linearGradient id={id('line')} gradientUnits="userSpaceOnUse" x1="123.17" y1="0" x2="302.83" y2="0">
            <stop stopColor="#E84C20" />
            <stop offset="1" stopColor="#CB429F" />
          </linearGradient>
          <linearGradient id={id('brand')} x1="0" y1="0.37" x2="1" y2="0.63">{BRAND_STOPS}</linearGradient>
          <linearGradient id={id('chip')} gradientUnits="userSpaceOnUse" x1="187" y1="104" x2="242.5" y2="104">{BRAND_STOPS}</linearGradient>
          {ARROWS.map((d, i) => (
            <mask key={d} id={id(`a${i}`)} maskUnits="userSpaceOnUse" x="0" y="0" width="426" height="244">
              <path data-arrow d={d} stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" pathLength={1} />
            </mask>
          ))}
          {BOXES.map((b) => (
            <clipPath key={b.id} id={id(`clip-${b.id}`)}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="3.67" />
            </clipPath>
          ))}
        </defs>

        <g data-scene>
          {/* the three soft discs behind everything */}
          <circle data-disc data-origin="120.6 111.79" cx="120.6" cy="111.79" r="63.4" fill={url('discL')} opacity="0.45" />
          <circle data-disc data-origin="311.36 111.54" cx="311.36" cy="111.54" r="63.4" fill={url('discR')} opacity="0.45" />
          <ellipse data-disc data-origin="209.5 111.5" cx="209.5" cy="111.5" rx="63.5" ry="62.5" fill={url('discM')} opacity="0.6" />

          {/* dashed connectors (revealed through drawing masks) */}
          {ARROWS.map((d, i) => (
            <path key={d} d={d} mask={url(`a${i}`)} stroke={url('line')} strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="2.76 3.95" />
          ))}
          {ARROWS.map((d) => (
            <path key={`t${d}`} data-traveler d={d} stroke={BLUE} strokeWidth="1.8" strokeLinecap="round" pathLength={1} />
          ))}

          {/* boxes: white fill, 1px gradient outline drawn inside the box (2px stroke clipped to it) */}
          {BOXES.map((b) => (
            <g key={b.id} data-box data-origin={`${b.x + b.w / 2} ${b.y + b.h / 2}`}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="3.67" fill="#fff" stroke={url('brand')} strokeWidth="2" clipPath={url(`clip-${b.id}`)} />
              {/* title-bar rule as a 1px rect: a gradient stroke on a zero-height line would not render */}
              {b.bar && <rect x={b.x} y={92.33} width={b.w} height="1" fill={url('brand')} />}
            </g>
          ))}

          {/* Build: code brackets */}
          <path data-detail d="M70.01 103.83L61.76 112.08L70.01 120.33M95.67 103.83L103.92 112.08L95.67 120.33M85.59 100.16L80.09 124" stroke={url('brand')} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* AI model: pins + gradient chip with the "AI" glyph */}
          <g data-detail>
            <g data-chip>
              <path
                d="M204.34 84V89.33M213 84V89.33M221.67 84V89.33M204.34 129.33V134.66M213 129.33V134.66M221.67 129.33V134.66M187.67 100.67H193M187.67 109.33H193M187.67 118H193M233 100.67H238.34M233 109.33H238.34M233 118H238.34"
                stroke={url('brand')}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="193" y="89.33" width="40" height="40" rx="2.67" fill={url('chip')} />
              <path d="M205.79 116H203.94L209.28 101.46H211.1L216.44 116H214.6L210.25 103.76H210.14L205.79 116ZM206.47 110.32H213.92V111.88H206.47V110.32ZM220.47 101.46V116H218.71V101.46H220.47Z" fill="#fff" />
            </g>
          </g>

          {/* Deploy: tick */}
          <path data-detail d="M331.24 113L339.49 121.25L355.99 102" stroke={url('brand')} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {dot(144.25, Y)}
          {dot(272.69, 109.37)}

          {/* arrowheads where the connectors reach the next box */}
          <path data-head d="M162 114V104L167 109Z" fill={url('brand')} />
          <path data-head d="M289 114V104L294 109Z" fill={url('brand')} />

          {LABELS.map(([text, x]) => (
            <text key={text} data-label x={x} y="171" textAnchor="middle" fontSize="10" fontWeight="400" fill="#000000" fontFamily="var(--font-sans)">
              {text}
            </text>
          ))}
        </g>
      </svg>
    </div>
  )
}
