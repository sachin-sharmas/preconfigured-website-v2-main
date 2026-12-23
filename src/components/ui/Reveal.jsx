'use client'

import { useEffect, useRef } from 'react'

/**
 * Reveal — appearance animation that plays once, the first time the element scrolls into view
 * (it stays shown afterwards, so scrolling back never replays it; a page reload does).
 * One IntersectionObserver is shared by every Reveal on the page and the class is toggled
 * directly on the element, so there is no per-element state or re-render. Styles live in
 * globals.css (.reveal, .reveal-*).
 *
 * Props:
 *  - as: wrapper element (default "div")
 *  - variant: "up" (fade + slide up) | "fade" (opacity only)
 *  - delay: seconds before the transition starts (use for staggering cards)
 */
let observer

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  )
  return observer
}

export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }
    const io = getObserver()
    io.observe(el)
    return () => io.unobserve(el)
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${variant} ${className}`}
      style={{ ...style, '--reveal-delay': `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
