'use client'

import { useEffect, useRef } from 'react'

/**
 * DotGrid — the "Letter Dot Grid" background from Figma, drawn on a canvas. Every pattern on the site
 * reacts to the cursor (`interactive`, on by default): each dot near it turns into a small "+" and melts
 * back. On light sections the "+" marks take the theme magenta; on dark bands they stay the dot colour.
 * Decorative only (aria-hidden, no pointer events);
 * place it absolutely inside a `relative overflow-hidden` section and size it with `className`.
 *
 * Props:
 *  - color: dot/plus colour (default #d6d6d6; use rgba(255,255,255,.22) on dark sections)
 *  - spacing: px between dots (default 24 as in the design, 16 on phones)
 *  - radius: px around the cursor inside which dots become pluses (90)
 *  - arm: half-length of a fully grown plus, px (6)
 *  - interactive: the hover-to-plus effect (default true; pass false for plain static dots)
 *  - hoverColor: colour of the "+" marks (default: magenta #CB429F when `color` is a hex grey, i.e. on
 *    light sections; the dot colour itself when it is an rgba() white, i.e. on dark bands)
 *  - holes: [{ x, y, w, h }] in the canvas's own px — dots inside are hidden, fading back in over
 *    `holeFeather` px outside each rectangle (used to keep dots out from behind text)
 *  - avoidText: keep dots out from behind the text of the surrounding section (headings, paragraphs,
 *    links, buttons), fading back in around it like `holes`; re-measured on resize
 *  - className: position / size classes (absolute, inset, width, height, opacity)
 */

// layout box ignoring CSS transforms (reveal animations), in document px
function layoutBox(el) {
  let x = 0
  let y = 0
  for (let n = el; n; n = n.offsetParent) {
    x += n.offsetLeft
    y += n.offsetTop
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight }
}

// the section's text blocks as holes in the canvas's own px, padded a little
function textHoles(canvas, pad = 16) {
  const section = canvas.closest('section')
  if (!section) return []
  const c = layoutBox(canvas)
  return [...section.querySelectorAll('h1, h2, h3, h4, p, li, a, button, blockquote, figcaption')]
    .filter((el) => el instanceof HTMLElement && el.offsetWidth && el.offsetHeight)
    .map((el) => {
      const b = layoutBox(el)
      return { x: b.x - c.x - pad, y: b.y - c.y - pad, w: b.w + pad * 2, h: b.h + pad * 2 }
    })
}

export default function DotGrid({ color = '#d6d6d6', spacing: spacingProp, radius = 90, arm = 6, interactive = true, hoverColor, holes = null, holeFeather = 36, avoidText = false, className = '' }) {
  const holesKey = holes ? JSON.stringify(holes) : ''
  const plusColor = hoverColor ?? (color.startsWith('#') ? '#cb429f' : color)
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let raf = 0
    let autoHoles = [] // `avoidText`: measured text blocks
    const FAR = -1e4
    const target = { x: FAR, y: FAR } // pointer, in canvas px
    const cur = { x: FAR, y: FAR } // smoothed pointer the dots react to

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = color
      ctx.strokeStyle = plusColor
      ctx.lineWidth = 1
      // tighter grid on phones (16px instead of 24px) so the smaller patches still hold plenty of dots
      const spacing = spacingProp ?? (window.innerWidth < 768 ? 16 : 24)
      const off = spacing / 2
      const dotR = 1.1
      const list = [...(holesKey ? JSON.parse(holesKey) : []), ...autoHoles]
      const holeAlpha = (x, y) => {
        let a = 1
        for (const r of list) {
          const dx = Math.max(r.x - x, 0, x - (r.x + r.w))
          const dy = Math.max(r.y - y, 0, y - (r.y + r.h))
          const d = Math.hypot(dx, dy)
          const t = Math.min(1, d / holeFeather)
          // smoothstep, so the edge of a hole reads as a soft fade rather than a cut-out box
          a = Math.min(a, t * t * (3 - 2 * t))
        }
        return a
      }
      for (let y = off; y < h; y += spacing) {
        for (let x = off; x < w; x += spacing) {
          const ha = list.length ? holeAlpha(x, y) : 1
          if (ha <= 0.02) continue
          ctx.globalAlpha = ha
          const d = Math.hypot(x - cur.x, y - cur.y)
          let t = d < radius ? 1 - d / radius : 0
          t = t * t * (3 - 2 * t) // ease
          if (t > 0.03) {
            const a = arm * t
            ctx.beginPath()
            ctx.moveTo(x - a, y)
            ctx.lineTo(x + a, y)
            ctx.moveTo(x, y - a)
            ctx.lineTo(x, y + a)
            ctx.stroke()
          }
          if (t < 0.97) {
            ctx.beginPath()
            ctx.arc(x, y, dotR * (1 - t), 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      ctx.globalAlpha = 1
    }

    const tick = () => {
      raf = 0
      cur.x += (target.x - cur.x) * 0.3
      cur.y += (target.y - cur.y) * 0.3
      draw()
      if (Math.abs(target.x - cur.x) > 0.2 || Math.abs(target.y - cur.y) > 0.2) raf = requestAnimationFrame(tick)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = Math.round(rect.width)
      h = Math.round(rect.height)
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (avoidText) autoHoles = textHoles(canvas)
      draw()
    }

    let wasNear = false
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const near = x > -radius && x < w + radius && y > -radius && y < h + radius
      if (!near && !wasNear) return
      if (near) {
        if (!wasNear) {
          // entering: start from the pointer itself instead of sliding in from far away
          cur.x = x
          cur.y = y
        }
        target.x = x
        target.y = y
      } else {
        target.x = FAR
        target.y = FAR
        cur.x = FAR
        cur.y = FAR
      }
      wasNear = near
      schedule()
    }
    const onLeave = () => {
      if (!wasNear) return
      wasNear = false
      target.x = cur.x = FAR
      target.y = cur.y = FAR
      schedule()
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    // text can reflow after first paint (web font swap), so measure once more once things settle
    const late = avoidText ? setTimeout(resize, 800) : 0
    if (interactive) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', onLeave)
    }
    return () => {
      clearTimeout(late)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [color, plusColor, spacingProp, radius, arm, interactive, holesKey, holeFeather, avoidText])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none block ${className}`} />
}
