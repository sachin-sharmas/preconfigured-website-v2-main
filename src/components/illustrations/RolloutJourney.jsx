'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * RolloutJourney — the "Forward deployment teams that build with you" card (home showcase).
 * Artwork: Figma v2 frame 2601:6554 "five_stage_growth_journey_editable 2" (427×244, the SVG's own
 * space). Motion: rebuilt frame by frame from the reference video "NEW 5/New/1_1.mp4" (1920×1104,
 * 30fps, 6.0s). Times below are seconds in that video.
 *
 *  0.03  the team pill fades in and widens to full width (done 0.23)
 *  0.27  the five people pop in left → right, 0.1s apart (done 0.77)
 *  0.80  the three arcs rise from behind the pill as one dome (1.05s, fast then easing), fading in
 *        inner → outer 0.12s apart
 *  1.55  the five stage circles fly out from the pill to their places (1.55, 1.70, 1.87, 2.07, 2.23;
 *        0.7s each, fast start and long settle)
 *  2.15  each circle's icon grows in (0.3s) and its label fades in just after: Discovery 2.15, Setup 2.30,
 *        Integration 2.50; Change Management builds piece by piece (top block 2.77, connectors
 *        2.97–3.2, lower blocks 3.37 / 3.47); Scale's three bars grow one by one (2.97, 3.10, 3.23)
 *  3.87  a small hop runs across the five people (done 4.33)
 *  4.33  one soft ring travels outwards across the arcs (done 4.75)
 *  5.00  the five icons give a light pulse one after another
 *  6.00  end of the clip; the scene fades out over 0.25s and the loop restarts
 *
 * Props: className, loop (default true), seek (dev only: pause the timeline at this second), onComplete
 */

const FONT = 'var(--font-sans)'
const PILL = { cx: 210, cy: 192.5 }
const PEOPLE_STEP = 15.4375
// the stage circles are drawn 1.3× the Figma r 23.5 (= r 30.5, the SystemsCircles node size, so the two home
// cards' circles match); their labels sit LABEL_LIFT higher to clear the bigger circles
const STAGE_SCALE = 30.5 / 23.5
const LABEL_LIFT = 30.5 - 23.5
const ARC_ORIGIN = '214 232' // the arcs' shared centre (below the card: only their upper halves show)

// circle centres in the 427×244 frame; `from` = where each one leaves the pill; `at` = start second
const STAGES = [
  { id: 'discovery', cx: 54, cy: 159, glyph: 0.95, from: [160, 178], at: 1.55, icon: 2.15, label: ['Discovery'], lx: 42.5, ly: 125.6 },
  { id: 'setup', cx: 122, cy: 104, glyph: 0.95, from: [185, 165], at: 1.7, icon: 2.3, label: ['Setup'], lx: 118, ly: 67.6 },
  { id: 'integration', cx: 215, cy: 80, glyph: 0.94, from: [214, 176], at: 1.87, icon: 2.5, label: ['Integration'], lx: 216, ly: 44.6 },
  { id: 'change', cx: 302, cy: 104, glyph: 0.8, from: [240, 165], at: 2.07, icon: 2.77, label: ['Change', 'Management'], lx: 308, ly: 57.6 },
  { id: 'scale', cx: 374, cy: 159, glyph: 0.84, from: [262, 180], at: 2.23, icon: 2.97, label: ['Scale'], lx: 376, ly: 125.6 },
]

function StageIcon({ id }) {
  if (id === 'discovery')
    return (
      <g fill="url(#rj-icon-discovery)">
        <path d="M51.1742 164.348C55.6887 164.348 59.3484 160.689 59.3484 156.174C59.3484 151.66 55.6887 148 51.1742 148C46.6597 148 43 151.66 43 156.174C43 160.689 46.6597 164.348 51.1742 164.348Z" />
        <path d="M64.0251 170.974C64.5621 171.511 65.4327 171.511 65.9697 170.974C66.5066 170.437 66.5066 169.566 65.9697 169.029L58.6363 161.696L56.6918 163.64L64.0251 170.974Z" />
      </g>
    )
  if (id === 'setup')
    return (
      <g>
        <path
          d="M120.5 93H123.5L124.35 95.5L126.35 96.35L128.75 95.2L130.9 97.35L129.75 99.75L130.6 101.75L133 102.5V105.5L130.5 106.35L129.65 108.35L130.8 110.75L128.65 112.9L126.25 111.75L124.25 112.6L123.5 115H120.5L119.65 112.5L117.65 111.65L115.25 112.8L113.1 110.65L114.25 108.25L113.4 106.25L111 105.5V102.5L113.5 101.65L114.35 99.65L113.2 97.25L115.35 95.1L117.75 96.25L119.75 95.4L120.5 93Z"
          fill="url(#rj-icon-setup)"
        />
        <circle cx="121.862" cy="103.8" r="4.268" fill="#fff" />
      </g>
    )
  if (id === 'integration')
    return (
      <g>
        <path d="M225.796 82.5443L225.314 82.2695L217.012 87.0038C216.031 87.5632 214.826 87.5632 213.845 87.0038L205.544 82.2695L205.062 82.5443C204.221 83.0259 204.217 84.2397 205.062 84.7186L213.846 89.726C214.827 90.2854 216.032 90.2854 217.013 89.726L225.797 84.7186C226.643 84.2397 226.638 83.025 225.797 82.5443H225.796Z" fill="url(#rj-icon-layer-1)" />
        <path d="M225.796 78.9019L225.317 78.6289H225.314L217.012 83.3632C216.031 83.9226 214.826 83.9226 213.845 83.3632L205.544 78.6289H205.541L205.062 78.9019C204.221 79.3853 204.217 80.6 205.062 81.0789L205.544 81.3519L213.846 86.0861C214.827 86.6456 216.032 86.6456 217.013 86.0861L225.315 81.3519L225.797 81.0789C226.643 80.6 226.638 79.3853 225.797 78.9019H225.796Z" fill="url(#rj-icon-layer-2)" />
        <path d="M205.063 77.4412L205.541 77.7142H205.544L213.846 82.4485C214.827 83.0079 216.032 83.0079 217.013 82.4485L225.315 77.7142H225.318L225.797 77.4412C226.64 76.9623 226.64 75.7458 225.797 75.2669L217.009 70.273C216.028 69.7163 214.828 69.7163 213.847 70.273L205.062 75.266C204.219 75.7449 204.219 76.9614 205.062 77.4403L205.063 77.4412Z" fill="url(#rj-icon-layer-3)" />
      </g>
    )
  if (id === 'change')
    // the Figma glyph split into the pieces the video builds one after another
    return (
      <g>
        <rect data-cm-top x="297.364" y="94" width="9.818" height="6.545" rx="1.636" fill="url(#rj-icon-change)" />
        <path data-cm-line d="M302.273 100.545V103.818" stroke="url(#rj-icon-change)" strokeWidth="1.636" pathLength={1} />
        <path data-cm-line d="M302.273 103.818H296.545C295.642 103.818 294.909 104.551 294.909 105.455V107.091" stroke="url(#rj-icon-change)" strokeWidth="1.636" pathLength={1} />
        <path data-cm-line d="M302.273 103.818H308C308.904 103.818 309.636 104.551 309.636 105.455V107.091" stroke="url(#rj-icon-change)" strokeWidth="1.636" pathLength={1} />
        <rect data-cm-left x="290" y="107.091" width="9.818" height="6.545" rx="1.636" fill="url(#rj-icon-change)" />
        <rect data-cm-right x="304.727" y="107.091" width="9.818" height="6.545" rx="1.636" fill="url(#rj-icon-change)" />
      </g>
    )
  return (
    <g>
      <rect data-bar x="363" y="159" width="6.002" height="8.798" rx="0.857" fill="url(#rj-icon-bar-1)" />
      <rect data-bar x="371" y="154.109" width="6.002" height="14.19" rx="0.857" fill="url(#rj-icon-bar-2)" />
      <rect data-bar x="379" y="149" width="6.002" height="19.298" rx="0.857" fill="url(#rj-icon-bar-3)" />
    </g>
  )
}

const BRAND_STOPS = (
  <>
    <stop offset="0.05" stopColor="#690375" />
    <stop offset="0.6" stopColor="#CB429F" />
    <stop offset="1" stopColor="#E84C20" />
  </>
)

export default function RolloutJourney({ className = '', loop = true, seek, onComplete }) {
  const rootRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)

    const ctx = gsap.context(() => {
      const scene = q('[data-scene]')
      const pill = q('[data-pill]')
      const people = q('[data-person]')
      const arcs = [0, 1, 2].map((i) => q(`[data-arc="${i}"]`)[0]) // inner → outer
      const ripple = q('[data-ripple]')
      const stages = STAGES.map((s) => {
        const el = q(`[data-stage="${s.id}"]`)[0]
        return {
          s,
          el,
          origin: `${s.cx} ${s.cy}`,
          icon: el.querySelector('[data-icon]'),
          label: q(`[data-label="${s.id}"]`)[0],
        }
      })
      const cm = {
        top: q('[data-cm-top]'),
        lines: q('[data-cm-line]'),
        left: q('[data-cm-left]'),
        right: q('[data-cm-right]'),
      }
      const bars = q('[data-bar]')

      const reset = () => {
        gsap.set(scene, { opacity: 1 })
        gsap.set(pill, { opacity: 0, scaleX: 0.62, svgOrigin: `${PILL.cx} ${PILL.cy}` })
        people.forEach((p) => gsap.set(p, { opacity: 0, scale: 0.35, y: 0, svgOrigin: p.dataset.origin }))
        gsap.set(arcs, { opacity: 0, scale: 0.3, svgOrigin: ARC_ORIGIN })
        gsap.set(ripple, { opacity: 0, scale: 0.6, svgOrigin: ARC_ORIGIN })
        stages.forEach(({ s, el, origin, icon, label }) => {
          gsap.set(el, { opacity: 0, scale: 0.5, x: s.from[0] - s.cx, y: s.from[1] - s.cy, svgOrigin: origin })
          // Change Management and Scale build from their own pieces, so their wrappers stay at full size
          gsap.set(icon, { scale: s.id === 'change' || s.id === 'scale' ? 1 : 0, svgOrigin: origin })
          gsap.set(label, { opacity: 0 })
        })
        gsap.set(cm.top, { scale: 0, svgOrigin: '302.27 97.27' })
        gsap.set(cm.lines, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        gsap.set(cm.left, { scale: 0, svgOrigin: '294.91 110.36' })
        gsap.set(cm.right, { scale: 0, svgOrigin: '309.64 110.36' })
        bars.forEach((b) => gsap.set(b, { scaleY: 0, svgOrigin: `${Number(b.getAttribute('x')) + 3} 168.3` }))
      }
      reset()

      // lazy: false → every tween writes to the DOM on the tick it starts, so seeking is exact
      const tl = gsap.timeline({
        repeat: loop ? -1 : 0,
        onRepeat: reset,
        onComplete: () => onCompleteRef.current?.(), // fires after the fade-out when loop is false
        defaults: { lazy: false },
      })

      // 1. pill
      tl.to(pill, { opacity: 1, duration: 0.12, ease: 'power1.out' }, 0.03)
      tl.to(pill, { scaleX: 1, duration: 0.2, ease: 'power2.out' }, 0.03)

      // 2. people, left → right
      people.forEach((p, i) => {
        tl.to(p, { opacity: 1, scale: 1, duration: 0.13, ease: 'power2.out' }, 0.27 + i * 0.1)
      })

      // 3. arcs rise from behind the pill, inner → outer
      // (they grow together as one dome; only their fade-in is staggered)
      tl.to(arcs, { scale: 1, duration: 1.05, ease: 'power2.out' }, 0.8)
      arcs.forEach((a, i) => tl.to(a, { opacity: 1, duration: 0.25, ease: 'power1.out' }, 0.8 + i * 0.12))

      // 4. stage circles fly out of the pill
      stages.forEach(({ s, el }) => {
        tl.to(el, { opacity: 1, duration: 0.1, ease: 'none' }, s.at)
        tl.to(el, { scale: 1, duration: 0.25, ease: 'power2.out' }, s.at)
        tl.to(el, { x: 0, y: 0, duration: 0.7, ease: 'power4.out' }, s.at)
      })

      // 5. icons + labels
      stages.forEach(({ s, icon, label }) => {
        if (s.id !== 'change' && s.id !== 'scale') tl.to(icon, { scale: 1, duration: 0.3, ease: 'power1.out' }, s.icon)
        tl.to(label, { opacity: 1, duration: 0.2, ease: 'power1.out' }, s.icon + 0.1)
      })
      // Change Management: top block → connectors → lower blocks
      tl.to(cm.top, { scale: 1, duration: 0.25, ease: 'power1.out' }, 2.77)
      tl.to(cm.lines[0], { attr: { 'stroke-dashoffset': 0 }, duration: 0.08, ease: 'none' }, 2.97)
      tl.to([cm.lines[1], cm.lines[2]], { attr: { 'stroke-dashoffset': 0 }, duration: 0.17, ease: 'none' }, 3.05)
      tl.to(cm.left, { scale: 1, duration: 0.15, ease: 'back.out(1.6)' }, 3.37)
      tl.to(cm.right, { scale: 1, duration: 0.15, ease: 'back.out(1.6)' }, 3.47)
      // Scale: three bars, one by one
      ;[2.97, 3.1, 3.23].forEach((at, i) => tl.to(bars[i], { scaleY: 1, duration: 0.14, ease: 'power2.out' }, at))

      // 6. a hop runs across the people
      people.forEach((p, i) => {
        const at = 3.87 + i * 0.065
        tl.to(p, { y: -2.4, duration: 0.1, ease: 'power1.out' }, at)
        tl.to(p, { y: 0, duration: 0.14, ease: 'power1.in' }, at + 0.1)
      })

      // 7. one soft ring travels out across the arcs
      tl.fromTo(ripple, { opacity: 0.9, scale: 0.6 }, { opacity: 0, scale: 1.02, duration: 0.42, ease: 'power1.out', immediateRender: false }, 4.33)

      // 8. light icon pulse, left → right
      stages.forEach(({ icon }, i) => {
        const at = 5.0 + i * 0.12
        tl.to(icon, { scale: 1.12, duration: 0.18, ease: 'sine.inOut' }, at)
        tl.to(icon, { scale: 1, duration: 0.26, ease: 'sine.inOut' }, at + 0.18)
      })

      // 9. the clip ends at 6.0; fade out and loop
      tl.to(scene, { opacity: 0, duration: 0.25, ease: 'power1.in' }, 6.0)

      if (seek != null) {
        tl.pause(seek, false) // false → update callbacks still fire while seeking
        gsap.ticker.tick() // flush any deferred renders so a frozen frame is exact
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
      <svg
        viewBox="0 0 427 244"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        role="img"
        aria-label="Rollout journey: discovery, setup, integration, change management, scale"
      >
        <defs>
          {/* arcs without SVG filters (they made the animation stutter): each band is a radial gradient that is
              strongest along its rim and melts to near-white towards the next band, as in the video */}
          <radialGradient id="rj-arc-outer" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.74" stopColor="#CB429F" stopOpacity="0.02" />
            <stop offset="0.9" stopColor="#CB429F" stopOpacity="0.2" />
            <stop offset="0.965" stopColor="#CB429F" stopOpacity="0.25" />
            <stop offset="1" stopColor="#CB429F" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="rj-arc-mid" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.74" stopColor="#C74AA8" stopOpacity="0.03" />
            <stop offset="0.9" stopColor="#C74AA8" stopOpacity="0.19" />
            <stop offset="0.97" stopColor="#C74AA8" stopOpacity="0.26" />
            <stop offset="1" stopColor="#C74AA8" stopOpacity="0.05" />
          </radialGradient>
          <radialGradient id="rj-arc-inner" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.55" stopColor="#E9537A" stopOpacity="0.1" />
            <stop offset="0.93" stopColor="#E9537A" stopOpacity="0.24" />
            <stop offset="0.98" stopColor="#E9537A" stopOpacity="0.26" />
            <stop offset="1" stopColor="#E9537A" stopOpacity="0.06" />
          </radialGradient>
          {/* soft plum shadow under each stage circle: a plain gradient disc, no blur filter */}
          <radialGradient id="rj-shadow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.5" stopColor="#81137F" stopOpacity="0.11" />
            <stop offset="1" stopColor="#81137F" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="rj-fade" x1="213.5" y1="130" x2="213.5" y2="244" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" stopOpacity="0" />
            <stop offset="0.356" stopColor="#fff" stopOpacity="0.59" />
            <stop offset="0.692" stopColor="#fff" />
          </linearGradient>
          {/* ring stroke: the brand gradient across each 46px circle */}
          <linearGradient id="rj-ring" x1="0" y1="0.37" x2="1" y2="0.63">{BRAND_STOPS}</linearGradient>
          <linearGradient id="rj-pill" x1="154" y1="187.8" x2="223.7" y2="247" gradientUnits="userSpaceOnUse">{BRAND_STOPS}</linearGradient>
          <linearGradient id="rj-icon-discovery" x1="43" y1="153.98" x2="65" y2="161" gradientUnits="userSpaceOnUse">{BRAND_STOPS}</linearGradient>
          <linearGradient id="rj-icon-setup" x1="111" y1="101.05" x2="133" y2="108.5" gradientUnits="userSpaceOnUse">
            <stop offset="0.145" stopColor="#690375" />
            <stop offset="0.6" stopColor="#CB429F" />
            <stop offset="1" stopColor="#E84C20" />
          </linearGradient>
          <linearGradient id="rj-icon-layer-1" x1="204.43" y1="85.15" x2="219.54" y2="96.46" gradientUnits="userSpaceOnUse">{BRAND_STOPS}</linearGradient>
          <linearGradient id="rj-icon-layer-2" x1="204.43" y1="81.51" x2="219.54" y2="92.82" gradientUnits="userSpaceOnUse">{BRAND_STOPS}</linearGradient>
          <linearGradient id="rj-icon-layer-3" x1="204.43" y1="74.62" x2="223.99" y2="83.48" gradientUnits="userSpaceOnUse">{BRAND_STOPS}</linearGradient>
          <linearGradient id="rj-icon-change" x1="290" y1="101.19" x2="313.65" y2="109.11" gradientUnits="userSpaceOnUse">
            <stop offset="0.145" stopColor="#690375" />
            <stop offset="0.6" stopColor="#CB429F" />
            <stop offset="1" stopColor="#E84C20" />
          </linearGradient>
          <linearGradient id="rj-icon-bar-1" x1="363" y1="162.22" x2="383.08" y2="160.07" gradientUnits="userSpaceOnUse">{BRAND_STOPS}</linearGradient>
          <linearGradient id="rj-icon-bar-2" x1="368.5" y1="160" x2="379.78" y2="158.52" gradientUnits="userSpaceOnUse">{BRAND_STOPS}</linearGradient>
          <linearGradient id="rj-icon-bar-3" x1="374" y1="156" x2="383.69" y2="154.2" gradientUnits="userSpaceOnUse">{BRAND_STOPS}</linearGradient>
          <clipPath id="rj-clip">
            <rect width="427" height="244" />
          </clipPath>
        </defs>

        <g data-scene clipPath="url(#rj-clip)">
          {/* arcs (Figma "Group 127"). DOM order outer → inner; data-arc numbers them inner → outer.
              The white ellipse under the two inner bands clears the band behind it, which gives the light
              gap the design gets from its white rims. */}
          <g data-arc="2">
            <ellipse cx="214" cy="232" rx="188" ry="153" fill="url(#rj-arc-outer)" />
          </g>
          <g data-arc="1">
            <ellipse cx="214" cy="229" rx="153" ry="124" fill="#fff" fillOpacity="0.55" />
            <ellipse cx="214" cy="229" rx="153" ry="124" fill="url(#rj-arc-mid)" />
          </g>
          <g data-arc="0">
            <ellipse cx="214" cy="231" rx="120" ry="97" fill="#fff" fillOpacity="0.6" />
            <ellipse cx="214" cy="231" rx="120" ry="97" fill="url(#rj-arc-inner)" />
          </g>
          <ellipse data-ripple cx="214" cy="232" rx="186" ry="151" stroke="#fff" strokeOpacity="0.9" strokeWidth="1.2" opacity="0" />
          {/* the arcs fade to white towards the bottom of the card */}
          <rect y="130" width="427" height="114" fill="url(#rj-fade)" />

          {/* stage circles */}
          {STAGES.map((s) => (
            <g key={s.id} data-stage={s.id}>
              {/* the whole stage (shadow, ring, glyph) is drawn STAGE_SCALE× the Figma size about its centre */}
              <g transform={`translate(${s.cx} ${s.cy}) scale(${STAGE_SCALE}) translate(${-s.cx} ${-s.cy})`}>
              <circle cx={s.cx + 2} cy={s.cy + 4} r="31" fill="url(#rj-shadow)" />
              <circle cx={s.cx} cy={s.cy} r="23.5" fill="#fff" stroke="url(#rj-ring)" />
              {/* the clip draws the glyphs a little smaller than the Figma frame (`glyph`), about the circle's centre */}
              <g transform={`translate(${s.cx} ${s.cy}) scale(${s.glyph}) translate(${-s.cx} ${-s.cy})`}>
                <g data-icon>
                  <StageIcon id={s.id} />
                </g>
              </g>
              </g>
            </g>
          ))}

          {/* team pill (above the circles: they emerge from behind it) */}
          <g data-pill>
            <rect x="154.508" y="175.348" width="110.996" height="34.303" rx="17.1515" fill="#fff" stroke="url(#rj-pill)" />
          </g>
          {Array.from({ length: 5 }, (_, i) => {
            const dx = i * PEOPLE_STEP
            return (
              // the outer <g> carries the static offset, the inner one is what GSAP animates
              <g key={i} transform={`translate(${dx} 0)`}>
                <g data-person data-origin="179.25 200.94">
                  <path
                    d="M187.49 200.544C187.49 200.678 187.486 200.81 187.481 200.941H171.01C171.004 200.81 171 200.678 171 200.544C171 196.151 174.699 192.578 179.245 192.578C183.791 192.578 187.49 196.151 187.49 200.544Z"
                    fill="#690375"
                    stroke={i ? '#fff' : 'none'}
                    strokeWidth="2.1"
                    paintOrder="stroke"
                  />
                  <circle cx="179.249" cy="188.483" r="4.484" fill="#690375" />
                </g>
              </g>
            )
          })}

          {/* labels: Inter 10px #0F172A, centred on their circles (x = cx) */}
          {STAGES.map((s) => (
            <text key={s.id} data-label={s.id} x={s.cx} y={s.ly - LABEL_LIFT} textAnchor="middle" fontSize="10" fill="#0F172A" fontFamily={FONT}>
              {s.label.map((l, i) => (
                <tspan key={l} x={s.cx} dy={i ? 12 : 0}>
                  {l}
                </tspan>
              ))}
            </text>
          ))}
        </g>
      </svg>
    </div>
  )
}
