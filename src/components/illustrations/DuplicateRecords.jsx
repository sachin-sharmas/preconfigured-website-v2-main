'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

// "Bad data means bad AI" card (Figma 425×244): three fanned record cards feed an AI chip whose answer is wrong
const INK = '#2C222A'
const PLUM = '#4A1F57'
const ORANGE = '#E84C20'
const HL = '#FAE0DF'
const PILL_STROKE = '#DCC8D4'
const FONT = 'var(--font-sans)'
// cards: centre (cx, cy), size, tilt in degrees
const LEFT = { cx: 126, cy: 92, w: 98, h: 94, rot: -6.5, dy: 4 }
const MID = { cx: 211.5, cy: 74.5, w: 101, h: 104, rot: 2.2 }
const RIGHT = { cx: 297.5, cy: 99.5, w: 97, h: 92, rot: 9, dy: 3 }
const LINKS = [
  'M147.5 137.5 C152 147 180 151 201 152.5',
  'M209.7 129 V147.5',
  'M257.5 141 C254 149 232 151 218.5 152.5',
]
const CHIP = { cx: 205, cy: 179.5 }
const HOLD_AT = 6.2
const FADE_OUT = 6.7

export default function DuplicateRecords({ className = '', loop = true, seek, onComplete }) {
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
      const highlights = q('[data-hl]')
      const warns = q('[data-warn]')
      const links = q('[data-link]')
      const chevron = q('[data-chevron]')
      const chip = q('[data-chip]')[0]
      const sparks = q('[data-spark]')
      const bubble = q('[data-bubble]')[0]
      const bubbleLines = q('[data-bline]')
      const xmark = q('[data-x]')[0]

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        gsap.set(glow, { svgOrigin: '212 160', scale: 0.85, opacity: 0 })
        cards.forEach((c) => {
          const [x, y] = c.dataset.origin.split(' ').map(Number)
          gsap.set(c, { svgOrigin: c.dataset.origin, x: (213 - x) * 0.5, y: 14 + (74 - y) * 0.2, rotation: -Number(c.dataset.rot), scale: 0.9, opacity: 0 })
        })
        gsap.set(highlights, { opacity: 0 })
        warns.forEach((w) => gsap.set(w, { svgOrigin: w.dataset.origin, scale: 0, opacity: 0, rotation: 0 }))
        gsap.set(links, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        gsap.set(chevron, { opacity: 0, y: -4 })
        gsap.set(chip, { svgOrigin: `${CHIP.cx} ${CHIP.cy}`, scale: 0.6, opacity: 0 })
        gsap.set(sparks, { svgOrigin: '217 168', scale: 0, opacity: 0 })
        gsap.set(bubble, { svgOrigin: '227 179.5', scale: 0, opacity: 0 })
        gsap.set(bubbleLines, { opacity: 0, x: -4 })
        gsap.set(xmark, { svgOrigin: '280 179.2', scale: 0, opacity: 0, rotation: 0 })
      }
      reset()

      const tl = gsap.timeline({
        repeat: loop ? -1 : 0,
        repeatDelay: 0.3,
        onRepeat: reset,
        onComplete: () => onCompleteRef.current?.(),
        defaults: { lazy: false },
      })

      // 1. glow, then the cards fan out one by one (left, right, centre on top)
      tl.to(glow, { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' }, 0.05)
      cards.forEach((c, i) => tl.to(c, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.4)' }, 0.2 + i * 0.25))

      // 2. bad rows light up, warnings pop
      tl.to(highlights, { opacity: 1, duration: 0.3, stagger: 0.15 }, 1.3)
      warns.forEach((w, i) => tl.to(w, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(3)' }, 1.45 + i * 0.15))

      // 3. the data flows down to the chip
      tl.to(links, { attr: { 'stroke-dashoffset': 0 }, duration: 0.7, ease: 'power1.inOut', stagger: 0.1 }, 2.0)
      tl.to(chevron, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }, 2.65)
      tl.to(chip, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2)' }, 2.8)

      // 4. the chip strains (sparks), then answers wrongly
      const strain = (T) => {
        tl.to(chip, { scale: 1.08, duration: 0.15, ease: 'power1.out' }, T)
        tl.to(chip, { scale: 1, duration: 0.3, ease: 'power1.inOut' }, T + 0.15)
        tl.fromTo(sparks, { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.18, stagger: 0.06, ease: 'back.out(3)', immediateRender: false }, T + 0.05)
        tl.to(sparks, { opacity: 0.35, duration: 0.1, stagger: 0.06, yoyo: true, repeat: 3 }, T + 0.35)
      }
      const shake = (T) => {
        tl.to(xmark, { rotation: -14, duration: 0.07 }, T)
        tl.to(xmark, { rotation: 14, duration: 0.1 }, T + 0.07)
        tl.to(xmark, { rotation: -8, duration: 0.08 }, T + 0.17)
        tl.to(xmark, { rotation: 0, duration: 0.12, ease: 'power1.out' }, T + 0.25)
      }
      strain(3.2)
      tl.to(bubble, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.8)' }, 3.75)
      tl.to(bubbleLines, { opacity: 1, x: 0, duration: 0.25, stagger: 0.1 }, 4.0)
      tl.to(xmark, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(3)' }, 4.25)
      shake(4.6)
      warns.forEach((w, i) => {
        tl.to(w, { scale: 1.2, duration: 0.15, ease: 'power1.out' }, 5.0 + i * 0.1)
        tl.to(w, { scale: 1, duration: 0.25, ease: 'power1.inOut' }, 5.15 + i * 0.1)
      })
      strain(5.1)
      shake(5.6)

      // 5. hold, fade out
      tl.to(scene, { opacity: 0, duration: 0.4, ease: 'power1.in' }, FADE_OUT)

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

  const grad = `url(#${uid}-brand)`
  const pill = (x, y, w) => <rect x={x} y={y} width={w} height="4.4" rx="2.2" fill="#fff" stroke={PILL_STROKE} strokeWidth="0.5" />
  const personOutline = (
    <g stroke={grad} strokeWidth="0.9" fill="none">
      <circle cx="22.3" cy="50.6" r="2.7" />
      <path d="M16.6 60 A5.7 4.9 0 0 1 28 60 Z" strokeLinejoin="round" />
    </g>
  )
  const warning = (c, x, y) => {
    const ox = c.cx - c.w / 2
    const oy = c.cy - c.h / 2 + (c.dy || 0)
    // origin in scene coordinates (rotation ignored: close enough for a pop)
    return (
      <g data-warn data-origin={`${ox + x + 5.5} ${oy + y + 5}`}>
        <path d={`M${x + 5.5} ${y} L${x + 11} ${y + 9.6} H${x} Z`} fill={ORANGE} stroke={ORANGE} strokeWidth="1.4" strokeLinejoin="round" />
        <path d={`M${x + 5.5} ${y + 3} V${y + 6.2}`} stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx={x + 5.5} cy={y + 8.1} r="0.65" fill="#fff" />
      </g>
    )
  }
  const card = (c, title, icon, body) => (
    <g data-card data-origin={`${c.cx} ${c.cy}`} data-rot={c.rot}>
      <g transform={`translate(${c.cx} ${c.cy}) rotate(${c.rot}) translate(${-c.w / 2} ${-c.h / 2})`}>
        <rect x="0" y="0" width={c.w} height={c.h} rx="6" fill={`url(#${uid}-card)`} stroke={grad} strokeWidth="0.9" />
        {icon}
        <text x="35" y="21.5" fontSize="10" fontWeight="400" fill={INK} fontFamily={FONT} letterSpacing="-0.1">
          {title[0]}
          <tspan x="35" dy="9">
            {title[1]}
          </tspan>
        </text>
        <rect x="5" y="37.6" width={c.w - 10} height="0.8" fill={`url(#${uid}-rule)`} />
        <g transform={c.dy ? `translate(0 ${c.dy})` : undefined}>
          {personOutline}
          {pill(41, 47.8, 42)}
          {pill(41, 55.8, 28)}
          {body}
        </g>
      </g>
    </g>
  )

  return (
    <div ref={rootRef} className={`flex h-full w-full items-center justify-center ${className}`}>
      <svg viewBox="0 0 425 244" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" role="img" aria-label="Bad data means bad AI">
        <defs>
          <linearGradient id={`${uid}-brand`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#690375" />
            <stop offset="0.55" stopColor="#CB429F" />
            <stop offset="1" stopColor="#E84C20" />
          </linearGradient>
          <linearGradient id={`${uid}-rule`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#690375" />
            <stop offset="1" stopColor="#CB429F" />
          </linearGradient>
          <linearGradient id={`${uid}-card`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FEF7FA" />
            <stop offset="1" stopColor="#FBEEF2" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#F6BCD2" stopOpacity="0.6" />
            <stop offset="0.55" stopColor="#F9D3E0" stopOpacity="0.45" />
            <stop offset="1" stopColor="#FDF2F5" stopOpacity="0" />
          </radialGradient>
          {LINKS.map((d, i) => (
            <mask key={d} id={`${uid}-m${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width="425" height="244">
              <path data-link d={d} stroke="#fff" strokeWidth="5" fill="none" pathLength={1} />
            </mask>
          ))}
        </defs>
        <g data-scene>
          <g data-glow>
            <ellipse cx="212" cy="155" rx="140" ry="128" fill={`url(#${uid}-glow)`} />
          </g>

          {/* dotted feeds down to the chip (drawn through masks so the dots survive) */}
          {LINKS.map((d, i) => (
            <path key={d} d={d} mask={`url(#${uid}-m${i})`} stroke={PLUM} strokeWidth="1.1" strokeLinecap="round" strokeDasharray="0.01 3.3" />
          ))}
          <path data-chevron d="M206 149.6 L209.7 153.8 L213.4 149.6" stroke={PLUM} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />

          {card(
            LEFT,
            ['Duplicate', 'accounts'],
            <g fill={grad}>
              <circle cx="22" cy="15" r="4.2" />
              <path d="M14.6 28.5 C14.6 23.6 17.9 20.6 22 20.6 C26.1 20.6 29.4 23.6 29.4 28.5 Z" />
            </g>,
            <>
              <rect data-hl x="6" y="68" width={LEFT.w - 12} height="16" rx="4" fill={HL} />
              {pill(11, 73.8, 40)}
              {warning(LEFT, LEFT.w - 28, 71)}
            </>,
          )}
          {card(
            RIGHT,
            ['Siloed', 'systems'],
            <g>
              <path d="M15 12.5 V27 A7 2.8 0 0 0 29 27 V12.5 Z" fill={grad} />
              <ellipse cx="22" cy="12.5" rx="7" ry="2.8" fill={grad} />
              <path d="M15 17.6 A7 2.8 0 0 0 29 17.6 M15 22.4 A7 2.8 0 0 0 29 22.4" stroke="#fff" strokeWidth="1" />
            </g>,
            <>
              {pill(10, 72, 46)}
              <g fill="#F4A891">
                <circle cx="73" cy="76" r="1.8" />
                <circle cx="79" cy="76" r="1.8" />
                <circle cx="85" cy="76" r="1.8" />
              </g>
            </>,
          )}
          {card(
            MID,
            ['Inconsistent', 'records'],
            <g>
              <rect x="15" y="10" width="14" height="18" rx="1.6" fill={grad} />
              <path d="M18.6 15 H25.4 M18.6 19 H25.4 M18.6 23 H23.4" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" />
            </g>,
            <>
              <rect data-hl x="6" y="64.5" width={MID.w - 12} height="16" rx="4" fill={HL} />
              {pill(11, 70.3, 39)}
              {warning(MID, MID.w - 22, 67.6)}
              {pill(10, 86.3, 46)}
            </>,
          )}

          {/* AI chip with sparks */}
          <g data-chip>
            <g stroke={grad} strokeWidth="1.1" strokeLinecap="round">
              <path d="M199 164.6 V168 M205 164.6 V168 M211 164.6 V168 M199 191 V194.4 M205 191 V194.4 M211 191 V194.4" />
              <path d="M189.6 173.5 H193 M189.6 179.5 H193 M189.6 185.5 H193 M217 173.5 H220.4 M217 179.5 H220.4 M217 185.5 H220.4" />
            </g>
            <rect x="193.4" y="168.1" width="23.2" height="22.8" rx="4" fill="#fff" stroke={grad} strokeWidth="1.2" />
            <text x={CHIP.cx} y="182.9" textAnchor="middle" fontSize="9" fontWeight="700" fill={INK} fontFamily={FONT}>
              AI
            </text>
          </g>
          <g stroke={ORANGE} strokeWidth="1.1" strokeLinecap="round">
            <path data-spark d="M215.2 159.4 L215.9 162.3" />
            <path data-spark d="M221.6 161.4 L219.4 164.3" />
            <path data-spark d="M225.6 166.6 L222.2 168.2" />
          </g>

          {/* the (wrong) answer */}
          <g data-bubble>
            <path
              d="M237.5 169.7 H287 A5 5 0 0 1 292 174.7 V184.2 A5 5 0 0 1 287 189.2 H237.5 A5 5 0 0 1 232.5 184.2 V183.3 L227.2 179.5 L232.5 175.7 V174.7 A5 5 0 0 1 237.5 169.7 Z"
              fill="#fff"
              stroke={grad}
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <rect data-bline x="239.3" y="176.5" width="27.5" height="3.3" rx="1.65" fill="#fff" stroke={PILL_STROKE} strokeWidth="0.5" />
            <rect data-bline x="239.3" y="181.6" width="19.5" height="3.3" rx="1.65" fill="#fff" stroke={PILL_STROKE} strokeWidth="0.5" />
            <g data-x>
              <circle cx="280" cy="179.2" r="4.9" fill="#fff" stroke={grad} strokeWidth="0.8" />
              <path d="M278 177.2 L282 181.2 M282 177.2 L278 181.2" stroke="#B0308F" strokeWidth="1" strokeLinecap="round" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}
