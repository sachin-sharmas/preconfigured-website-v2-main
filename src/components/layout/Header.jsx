'use client'

import { useEffect, useRef, useState } from 'react'
import Logo from '@/components/ui/Logo.jsx'
import Button from '@/components/ui/Button.jsx'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import MobileMenu from './MobileMenu.jsx'
import { NAV, isActivePath } from '@/content/navigation.js'

const HIDE_AFTER = 120 // px from the top of the page within which the header always shows
const MIN_DELTA = 6 // px of scrolling in one direction before it reacts (ignores jitter)

/**
 * Header — a floating white pill (fully rounded, no border, a soft bottom shadow: Figma 3684:967) fixed over the top of every page, with the banner or
 * page showing around it. It slides away on scroll down and comes back on scroll up (or when a link in it gets keyboard focus),
 * and always shows at the top of the page.
 * Size: 96px tall, 32px from the top and 64px from the sides from 1440px (40px from the sides below that), at most
 * 1312px wide so its edges line up with the content; 80px tall / 24px from the top on tablets; 60px tall / 12px all
 * round on phones. Pages without a banner leave room for it with their own top padding.
 * Inside: the dark logo (200px), the nav links (Plus Jakarta Sans 600, 18px/24px, black @80%, purple when active or
 * hovered) and the plum "Get in Touch" button. Below 1280px (six links + the button need the room): a 160px logo and a
 * hamburger that opens the MobileMenu panel (links + "Get in Touch").
 *
 * Rendered once in the root layout; the links come from content/navigation.js and use next/link.
 */
export default function Header() {
  const pathname = usePathname()
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const delta = y - lastY.current
      if (y <= HIDE_AFTER) setHidden(false)
      else if (delta > MIN_DELTA) setHidden(true)
      else if (delta < -MIN_DELTA) setHidden(false)
      if (Math.abs(delta) > MIN_DELTA) lastY.current = y
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    lastY.current = window.scrollY
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  // a new page starts with the header showing
  useEffect(() => setHidden(false), [pathname])

  return (
    // clicks beside the pill go through to the page
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 w-full transition-[translate] duration-300 ease-out has-[:focus-visible]:translate-y-0 motion-reduce:transition-none ${hidden ? '-translate-y-[calc(100%+32px)]' : 'translate-y-0'}`}
    >
      <div className="pointer-events-auto mx-auto mt-[12px] flex h-[60px] w-[calc(100%-24px)] max-w-[1312px] items-center justify-between rounded-full bg-white shadow-[0_4px_6.2px_rgba(0,0,0,0.05)] pr-[10px] pl-[18px] md:mt-[24px] md:h-[80px] md:w-[calc(100%-80px)] md:px-[32px] xl:mt-[32px] xl:h-[96px] xl:px-[36px] min-[1440px]:w-[calc(100%-128px)]">
        <span className="block xl:hidden"><Logo width={160} tone="dark" /></span>
        <span className="hidden xl:block"><Logo width={200} tone="dark" /></span>

        <nav aria-label="Main navigation" className="hidden items-center gap-[20px] xl:flex min-[1440px]:gap-[32px]">
          {NAV.map((item) => {
            const active = isActivePath(pathname, item.href)
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`flex h-[80px] items-center font-sans text-[16px] leading-[24px] font-semibold tracking-[-0.01em] transition-colors min-[1440px]:text-[18px] ${active ? 'text-purple' : 'text-black/80 hover:text-purple'}`}
              >
                {item.label}
              </Link>
            )
          })}
          <Button variant="headerSolid" />
        </nav>

        <MobileMenu nav={NAV} tone="dark" />
      </div>
    </header>
  )
}
