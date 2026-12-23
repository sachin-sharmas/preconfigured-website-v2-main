'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { isActivePath } from '@/content/navigation.js'
import Logo from '@/components/ui/Logo.jsx'
import Button from '@/components/ui/Button.jsx'

/**
 * MobileMenu — the hamburger navigation shown in the header below 1280px (the desktop nav is
 * hidden there). A 44×44 hamburger button (white, or #141413 via `tone="dark"` once the header is on
 * its glass background) opens a full-screen
 * dark gradient panel (same as the CtaBanner "Discover how AI…" band): the logo and close button on top, the nav links (Plus Jakarta Sans 400 20px/28px white,
 * 18px apart) and the outlined "Get in Touch" button at the bottom. Closes on link click, on the
 * close button, on Escape and when the viewport grows past 1280px; page scrolling is locked
 * while it is open. The panel slides in from the right edge (and back out to it) over 0.35s using
 * transform only (a compositor-only animation: fading it over the blurred hero photo was janky
 * on phones). The panel is portalled to <body>: the header animates with a transform, and a
 * transformed ancestor would turn the panel's `fixed` box into a box the size of the header.
 */
export default function MobileMenu({ nav = [], tone = 'light' }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  useEffect(() => setMounted(true), [])
  // any navigation closes the menu (a safety net for links inside the panel that don't close it themselves)
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 1280px)')
    const onMq = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      root.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className={`flex size-[44px] cursor-pointer items-center justify-center rounded-[6px] transition-colors ${tone === 'dark' ? 'text-[#141413] hover:bg-black/5' : 'text-white hover:bg-white/10'}`}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 7H21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M3 12H21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M3 17H21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>

      {mounted &&
        createPortal(
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-lenis-prevent
        className={`fixed inset-0 z-50 flex transform-gpu flex-col bg-plum bg-[linear-gradient(96deg,#2c0e37_30%,#14061a_108%,#000_116%)] px-[20px] pb-[24px] text-white md:px-[64px] md:pb-[40px] transition-[translate,visibility] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          open ? 'visible translate-x-0' : 'invisible translate-x-full'
        }`}
      >
        {/* same height and gutters as the header bar, so the logo doesn't jump when the panel opens */}
        <div className="flex h-[72px] shrink-0 items-center justify-between md:h-[96px]">
          <Logo width={160} />
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="flex size-[44px] cursor-pointer items-center justify-center rounded-[6px] text-white transition-colors hover:bg-white/10"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 5L19 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M19 5L5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* links are 40px tall (touch targets); the 6px gap keeps the 18px visual spacing */}
        <nav aria-label="Main navigation" className="mt-[10px] flex min-h-0 flex-col gap-[6px] overflow-y-auto">
          {nav.map((item) => {
            const active = isActivePath(pathname, item.href)
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`py-[6px] font-sans text-[20px] leading-[28px] font-normal tracking-[-0.01em] transition-colors ${active ? 'text-magenta' : 'text-white/90 hover:text-white'}`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto border-t border-white/15 pt-[24px]">
          <Button variant="onDark" className="w-full" onClick={() => setOpen(false)} />
        </div>
      </div>,
          document.body,
        )}
    </div>
  )
}
