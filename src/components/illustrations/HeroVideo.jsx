'use client'

import { useEffect, useRef } from 'react'

/**
 * HeroVideo — the home hero's background video: one clip (src/assets/figma-home/hero-banner-20261223-v3.mp4,
 * 1844×918 H.264, 30fps, ~25s, no sound) that loops forever. The hero photo under it is the clip's first frame (white on
 * the left running into the orange / magenta factory scenes on the right), so it is cropped the same way
 * (anchored to the top right at every size, so phones see its full right side) and sits on top of that photo: the photo shows while the
 * clip loads, and stays if it cannot play (reduced motion, data saver, autoplay blocked).
 *
 * Mobile autoplay: iOS and Android only autoplay videos that are muted *before* they load, and
 * React does not write the `muted` attribute into server-rendered HTML, so the video sets `muted`
 * itself on mount and then calls play(); `playsInline` keeps iPhones from going fullscreen.
 */
// `new URL(..., import.meta.url)` lets the bundler emit the mp4 from src/assets (importing .mp4 directly is not supported)
const SRC = new URL('../../assets/figma-home/hero-banner-20261223-v3.mp4', import.meta.url).toString()

export default function HeroVideo({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    // the clip can start before hydration, so the fade-in is a data attribute set on the element, not React state
    if (!v.paused) v.dataset.playing = ''
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.muted = true
    v.defaultMuted = true
    const p = v.play()
    if (p && p.catch) p.catch(() => {})
  }, [])

  return (
    <video
      ref={ref}
      src={SRC}
      muted
      playsInline
      loop
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
      onPlaying={(e) => (e.currentTarget.dataset.playing = '')}
      className={`absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 data-[playing]:opacity-100 ${className}`}
    />
  )
}
