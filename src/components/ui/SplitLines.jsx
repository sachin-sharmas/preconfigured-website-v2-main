'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/**
 * SplitLines — renders `text` and animates it line by line, following the real line breaks
 * (measured from a hidden one-span-per-word copy, re-measured on resize).
 *
 * Effects:
 *  - "wipe": each line is revealed left → right (clip-path), lines starting `step`s apart
 *  - "rise": each line slides up from behind a mask, lines starting `step`s apart (overlapping)
 *
 * Props:
 *  - text, as (container tag, default "span"), className
 *  - effect: "wipe" | "rise" (default "rise")
 *  - step: seconds between lines (default 0.1), duration: seconds per line
 *  - startIndex: offset the cascade (e.g. to continue a sequence from a previous block)
 *  - delay: base delay in seconds added to every line (to sync with a parent's reveal)
 *  - visible: controlled visibility; when omitted the component observes itself (threshold 0.3)
 *    and plays once, the first time it scrolls into view
 *  - onLines: optional callback with the number of lines (to chain other elements after it)
 */
export default function SplitLines({
  text,
  as: Tag = 'span',
  className = '',
  effect = 'rise',
  step = 0.1,
  duration = effect === 'wipe' ? 0.8 : 0.7,
  startIndex = 0,
  delay: baseDelay = 0,
  visible: controlled,
  onLines,
  ...rest
}) {
  const rootRef = useRef(null)
  const measureRef = useRef(null)
  const [lines, setLines] = useState(null)
  const [seen, setSeen] = useState(false)
  const visible = controlled ?? seen
  const words = text.split(' ')

  useLayoutEffect(() => {
    const el = measureRef.current
    if (!el) return
    const measure = () => {
      const spans = [...el.querySelectorAll('span[data-word]')]
      const out = []
      let top = null
      spans.forEach((s) => {
        if (s.offsetTop !== top) {
          out.push([])
          top = s.offsetTop
        }
        out[out.length - 1].push(s.textContent)
      })
      const next = out.map((ws) => ws.join(' '))
      setLines(next)
      onLines?.(next.length)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  useEffect(() => {
    if (controlled != null) return
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setSeen(true)
      io.disconnect()
    }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [controlled])

  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'
  const rendered = lines ?? [text]

  return (
    <Tag ref={rootRef} className={`relative block ${className}`} {...rest}>
      <span ref={measureRef} aria-hidden="true" className="invisible absolute inset-x-0 top-0 block">
        {words.map((w, i) => (
          <span key={i} data-word>
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>

      {rendered.map((line, i) => {
        const delay = `${baseDelay + (startIndex + i) * step}s`
        if (effect === 'wipe') {
          return (
            <span
              key={`${i}-${line}`}
              className="block"
              style={{
                clipPath: visible ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
                transition: `clip-path ${duration}s ${ease} ${delay}`,
              }}
            >
              {line}
            </span>
          )
        }
        return (
          <span key={`${i}-${line}`} className="block overflow-hidden" style={{ paddingBottom: '0.08em', marginBottom: '-0.08em' }}>
            <span
              className="block"
              style={{
                transform: visible ? 'translateY(0)' : 'translateY(110%)',
                transition: `transform ${duration}s ${ease} ${delay}`,
              }}
            >
              {line}
            </span>
          </span>
        )
      })}
    </Tag>
  )
}
