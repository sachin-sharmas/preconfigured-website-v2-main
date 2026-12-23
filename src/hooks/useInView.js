'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * useInView — tracks whether an element is on screen. Returns [ref, inView]; attach ref to the
 * element. `threshold` is how much of it (0–1) must be visible to count.
 * Used to start auto-advancing sections only once the visitor reaches them.
 */
export default function useInView(threshold = 0.3) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold })
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
}
