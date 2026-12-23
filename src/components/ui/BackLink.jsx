import Link from 'next/link'
import { ArrowLeft } from '@/components/ui/Icons.jsx'

/**
 * BackLink — the "← Events" / "← Blog" link above the event and blog pages (Figma: Plus Jakarta Sans 500 20/24
 * -0.01em #61605E, 16px arrow, 8px gap). The arrow nudges left on hover.
 */
export default function BackLink({ href, children, className = '' }) {
  return (
    <Link
      href={href}
      className={`group -my-[8px] inline-flex min-h-[40px] items-center gap-[8px] py-[8px] font-sans text-[18px] leading-[24px] font-medium tracking-[-0.01em] text-[#61605e] transition-colors hover:text-purple md:text-[20px] ${className}`}
    >
      <ArrowLeft className="shrink-0 transition-transform duration-200 group-hover:-translate-x-[3px]" />
      {children}
    </Link>
  )
}
