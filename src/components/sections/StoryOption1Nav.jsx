'use client'

import { useEffect, useState } from 'react'

// "On this page" list for the option-1 story: highlights the section currently being read.
export default function StoryOption1Nav({ label, items }) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    const targets = items.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (!targets.length || typeof IntersectionObserver === 'undefined') return
    // a section counts as current once its top passes the upper third of the viewport
    const io = new IntersectionObserver(
      () => {
        const line = window.innerHeight * 0.33
        let current = targets[0].id
        targets.forEach((el) => {
          if (el.getBoundingClientRect().top <= line) current = el.id
        })
        setActive(current)
      },
      { rootMargin: '0px 0px -60% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  const jump = (event, id) => {
    const el = document.getElementById(id)
    if (!el) return
    event.preventDefault()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <nav aria-label={label} className="flex flex-col">
      <p className="font-display text-[14px] leading-[16px] font-normal tracking-[0.6px] text-[#61605e] uppercase">{label}</p>
      <ul className="mt-[10px] flex flex-col gap-[4px]">
        {items.map((item) => {
          const isActive = item.id === active
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(event) => jump(event, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`block border-l-2 py-[6px] pl-[12px] font-display text-[14px] leading-[20px] font-normal transition-colors duration-200 hover:border-orange hover:text-orange ${
                  isActive ? 'border-orange text-orange' : 'border-[#61605e]/20 text-[#020618]'
                }`}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
