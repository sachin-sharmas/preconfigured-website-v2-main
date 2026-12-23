'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * CustomerServiceFlow — Workflows panel illustration for the Customer Service tab.
 * Artwork: the v2 design "Customer service.png" (1682×660, drawn straight on white; coordinates are
 * that image's own pixels): a pink disc (left) and a peach disc (right) with dashed rings behind a
 * warranty conversation — the customer's mist bubble with a ringed avatar top-right, three mist check
 * chips (orange → magenta check discs), and the AI's reply in the plum → purple → rose bubble with a
 * sparkle avatar bottom-left. Text Inter 23px.
 *
 *  0.00  the discs swell in, the dashed rings fade in and keep turning slowly
 *  0.30  the customer bubble rises, the avatar pops (0.6), its two lines fade in (0.7 / 0.85)
 *  1.30  check chips every 0.8s: the chip slides in, a spinner turns, then the check pops and its
 *        tick draws
 *  4.00  the AI avatar pops, the reply bubble rises with bouncing typing dots and a shimmer
 *  5.30  the dots go; the reply's two lines fade up in turn; holds
 *  7.50  the conversation fades out; the loop restarts at 8.0
 *
 * The parent remounts it each time the tab is shown. With reduced motion the finished conversation is
 * shown without movement.
 * Props: className, loop (default true), seek (dev only: pause at this second)
 */

const W = 1682
const H = 660
const INK = '#141413'
const BORDER = '#F0D2E7'
const MIST = '#F9F7FA'
const FONT = 'var(--font-sans)'

const DISCS = [
  { id: 'l', cx: 497, cy: 255, r: 163, ring: 123, from: '#F7E4F0', to: '#FFFFFF' },
  { id: 'r', cx: 1185, cy: 339, r: 256, ring: 207, from: '#FFFFFF', to: '#FEF0EC' },
]
const ROWS = [
  { y: 214, w: 330, text: 'Asset history checked' },
  { y: 292, w: 442, text: 'Warranty valid until March 2027' },
  { y: 370, w: 380, text: 'Part in stock, Memphis DC' },
]
const ROW_X = 582
const ROW_H = 66
const CHECK_X = 616
const ROW_START = 1.3
const ROW_GAP = 0.8
const REPLY_AT = 4.0
const HOLD_AT = 6.2
const FADE_AT = 7.5

export default function CustomerServiceFlow({ className = '', loop = true, seek }) {
  const rootRef = useRef(null)
  const uid = useId().replace(/:/g, '')

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const discs = q('[data-disc]')
      const rings = q('[data-ring]')
      const convo = q('[data-convo]')[0]
      const ask = q('[data-ask]')[0]
      const askLines = q('[data-ask-line]')
      const askAvatar = q('[data-ask-avatar]')[0]
      const rows = q('[data-row]')
      const aiAvatar = q('[data-ai-avatar]')[0]
      const reply = q('[data-reply]')[0]
      const dots = q('[data-dot]')
      const shine = q('[data-shine]')[0]
      const lines = q('[data-reply-line]')

      const spins = rings.map((r, i) =>
        gsap.to(r, { rotation: i ? -360 : 360, svgOrigin: `${DISCS[i].cx} ${DISCS[i].cy}`, duration: 60, ease: 'none', repeat: -1 }),
      )

      const reset = () => {
        gsap.set(convo, { opacity: 1 })
        discs.forEach((d, i) => gsap.set(d, { opacity: 0, scale: 0.82, svgOrigin: `${DISCS[i].cx} ${DISCS[i].cy}` }))
        gsap.set(rings, { opacity: 0 })
        gsap.set(ask, { opacity: 0, y: 14 })
        gsap.set(askLines, { opacity: 0 })
        gsap.set(askAvatar, { scale: 0, svgOrigin: '1101 92' })
        rows.forEach((row, i) => {
          const cy = ROWS[i].y + ROW_H / 2
          gsap.set(row, { opacity: 0, x: -18 })
          gsap.set(row.querySelector('[data-spinner]'), { opacity: 0, rotation: 0, svgOrigin: `${CHECK_X} ${cy}` })
          gsap.set(row.querySelector('[data-check]'), { scale: 0, svgOrigin: `${CHECK_X} ${cy}` })
          // dash via attributes (GSAP rounds CSS px values, which would make a 0–1 dash jump)
          gsap.set(row.querySelector('[data-tick]'), { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        })
        gsap.set(aiAvatar, { scale: 0, svgOrigin: '438 508' })
        gsap.set(reply, { opacity: 0, y: 14 })
        gsap.set(dots, { opacity: 1, y: 0 })
        gsap.set(shine, { attr: { x: 380 } })
        gsap.set(lines, { opacity: 0, y: 6 })
      }
      reset()

      const tl = gsap.timeline({ repeat: loop ? -1 : 0, repeatDelay: 0.1, onRepeat: reset, defaults: { lazy: false } })

      // backdrop
      discs.forEach((d, i) => tl.to(d, { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, i * 0.15))
      tl.to(rings, { opacity: 1, duration: 0.6, ease: 'power1.out', stagger: 0.15 }, 0.3)

      // customer message
      tl.to(ask, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.3)
      tl.to(askAvatar, { scale: 1, duration: 0.35, ease: 'back.out(2.2)' }, 0.6)
      tl.to(askLines, { opacity: 1, duration: 0.3, stagger: 0.15 }, 0.7)

      // check chips
      rows.forEach((row, i) => {
        const t = ROW_START + i * ROW_GAP
        const spinner = row.querySelector('[data-spinner]')
        tl.to(row, { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }, t)
        tl.to(spinner, { opacity: 1, duration: 0.12 }, t + 0.1)
        tl.to(spinner, { rotation: 540, duration: 0.5, ease: 'none' }, t + 0.1)
        tl.to(spinner, { opacity: 0, duration: 0.1 }, t + 0.55)
        tl.to(row.querySelector('[data-check]'), { scale: 1, duration: 0.3, ease: 'back.out(2.2)' }, t + 0.55)
        tl.to(row.querySelector('[data-tick]'), { attr: { 'stroke-dashoffset': 0 }, duration: 0.22, ease: 'power1.out' }, t + 0.68)
      })

      // AI reply: avatar, bubble with typing dots + shimmer, then the text
      tl.to(aiAvatar, { scale: 1, duration: 0.35, ease: 'back.out(2.2)' }, REPLY_AT)
      tl.to(reply, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, REPLY_AT + 0.1)
      tl.to(dots, { y: -5, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 3, stagger: 0.1 }, REPLY_AT + 0.35)
      tl.fromTo(shine, { attr: { x: 380 } }, { attr: { x: 1160 }, duration: 0.9, ease: 'power1.inOut', immediateRender: false }, REPLY_AT + 0.3)
      tl.to(dots, { opacity: 0, duration: 0.2 }, REPLY_AT + 1.3)
      tl.to(lines, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.25 }, REPLY_AT + 1.35)

      // fade the conversation out; the repeat restores everything
      tl.to(convo, { opacity: 0, duration: 0.4, ease: 'power1.in' }, FADE_AT)

      if (seek != null) {
        tl.pause(seek, false)
        gsap.ticker.tick()
        return
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        tl.pause(HOLD_AT)
        spins.forEach((s) => s.pause())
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
        aria-label="Customer service: compressor fault reported, asset history checked, warranty valid, part in stock, replacement ships today"
      >
        <defs>
          {DISCS.map((d) => (
            <linearGradient key={d.id} id={`${uid}-disc-${d.id}`} x1="0" y1="0.5" x2="1" y2="0.5">
              <stop offset="0" stopColor={d.from} />
              <stop offset="1" stopColor={d.to} />
            </linearGradient>
          ))}
          <linearGradient id={`${uid}-check`} x1="0" y1="0.2" x2="1" y2="0.8">
            <stop offset="0" stopColor="#E84C20" />
            <stop offset="1" stopColor="#CB429F" />
          </linearGradient>
          <linearGradient id={`${uid}-person`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2C0E37" />
            <stop offset="1" stopColor="#690375" />
          </linearGradient>
          <linearGradient id={`${uid}-reply`} x1="498" y1="476" x2="1145" y2="579" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#2C0E37" />
            <stop offset="0.6" stopColor="#690375" />
            <stop offset="1" stopColor="#A03584" />
          </linearGradient>
          <linearGradient id={`${uid}-ai`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0.2" stopColor="#2C0E37" />
            <stop offset="1" stopColor="#7B1379" />
          </linearGradient>
          <linearGradient id={`${uid}-shine`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.18" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id={`${uid}-reply-clip`}>
            <rect x="498" y="476" width="647" height="103" rx="12" />
          </clipPath>
        </defs>

        {/* backdrop discs with their dashed rings */}
        {DISCS.map((d) => (
          <g key={d.id}>
            <circle data-disc cx={d.cx} cy={d.cy} r={d.r} fill={`url(#${uid}-disc-${d.id})`} />
            <circle data-ring cx={d.cx} cy={d.cy} r={d.ring} stroke="#EFC2D4" strokeWidth="1.5" strokeDasharray="7 7" />
          </g>
        ))}

        <g data-convo>
          {/* customer message (the tail points at the avatar) */}
          <g data-ask>
            <path d="M1042 113L1065 110L1042 146" fill={MIST} stroke={BORDER} strokeWidth="1.5" strokeLinejoin="round" />
            <rect x="514" y="70" width="529" height="103" rx="12" fill={MIST} stroke={BORDER} strokeWidth="1.5" />
            {/* covers the tail's seam with the bubble */}
            <rect x="1040" y="114" width="4" height="30" fill={MIST} />
            <text data-ask-line x="532" y="112" fontSize="23" fill={INK} fontFamily={FONT}>
              Our compressor is showing fault code E42.
            </text>
            <text data-ask-line x="532" y="150" fontSize="23" fill={INK} fontFamily={FONT}>
              Serial CX-20817.
            </text>
          </g>
          <g data-ask-avatar>
            <circle cx="1101" cy="92" r="30" fill={MIST} stroke={BORDER} strokeWidth="1.5" />
            <circle cx="1101" cy="84.5" r="7.5" fill={`url(#${uid}-person)`} />
            <path d="M1087 109C1087 100.5 1093 96 1101 96C1109 96 1115 100.5 1115 109Z" fill={`url(#${uid}-person)`} />
          </g>

          {/* check chips */}
          {ROWS.map((r) => {
            const cy = r.y + ROW_H / 2
            return (
              <g key={r.text} data-row>
                <rect x={ROW_X} y={r.y} width={r.w} height={ROW_H} rx="10" fill={MIST} stroke={BORDER} strokeWidth="1.5" />
                <circle data-spinner cx={CHECK_X} cy={cy} r="13" stroke="#E84C20" strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray="0.65 0.35" />
                <circle data-check cx={CHECK_X} cy={cy} r="16" fill={`url(#${uid}-check)`} />
                <path
                  data-tick
                  d={`M${CHECK_X - 6.5} ${cy + 0.5}L${CHECK_X - 2} ${cy + 5}L${CHECK_X + 6.5} ${cy - 4.5}`}
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength="1"
                />
                <text x="644" y={cy + 8.5} fontSize="23" fill={INK} fontFamily={FONT}>
                  {r.text}
                </text>
              </g>
            )
          })}

          {/* AI reply */}
          <g data-ai-avatar>
            <circle cx="438" cy="508" r="32" fill={`url(#${uid}-ai)`} />
            <path d="M433 497L435.6 505.4L444 508L435.6 510.6L433 519L430.4 510.6L422 508L430.4 505.4Z" fill="#fff" />
            <path d="M447.5 492L448.8 495.7L452.5 497L448.8 498.3L447.5 502L446.2 498.3L442.5 497L446.2 495.7Z" fill="#fff" />
          </g>
          <g data-reply>
            <path d="M499 526L477 528L499 560Z" fill="#2C0E37" />
            <rect x="498" y="476" width="647" height="103" rx="12" fill={`url(#${uid}-reply)`} />
            <g clipPath={`url(#${uid}-reply-clip)`}>
              <rect data-shine x="380" y="476" width="160" height="103" fill={`url(#${uid}-shine)`} />
            </g>
            <circle data-dot cx="532" cy="527" r="5" fill="#fff" />
            <circle data-dot cx="550" cy="527" r="5" fill="#fff" opacity="0.8" />
            <circle data-dot cx="568" cy="527" r="5" fill="#fff" opacity="0.6" />
            <text data-reply-line x="517" y="518" fontSize="23" fill="#fff" fontFamily={FONT}>
              That’s a worn intake valve, covered under warranty.
            </text>
            <text data-reply-line x="517" y="556" fontSize="23" fill="#fff" fontFamily={FONT}>
              A replacement ships today and arrives Thursday.
            </text>
          </g>
        </g>
      </svg>
    </div>
  )
}
