import Link from 'next/link'
import Logo from '@/components/ui/Logo.jsx'
import DotGrid from '@/components/ui/DotGrid.jsx'
import { FOOTER_COLUMNS, TAGLINE } from '@/content/navigation.js'

/**
 * Footer — Figma v2 "Container:margin" 1440×333 (2347:2209), bg #F9F7FA, padding 65px 0 30px; 1328px container with
 * dot grids in the top-left (294×68) and bottom-right (475×140) corners.
 * Brand column (431px): 180×38 dark logo, paragraph 280px Plus Jakarta Sans 400 15px/24px #61605E
 * with 20px top padding. Nav columns at x=471, 799, 1127 of the 1328px row (a proportional grid):
 * heading Plus Jakarta Sans 500 14px/21px #61605E, first link 20px below, then 17px apart,
 * links Plus Jakarta Sans 400 14px/21px #141413 (purple #690375 on hover).
 * Bottom: 55px above a 1px #DBDBD8 rule, copyright 24px below, Plus Jakarta Sans 400 13px/20px #61605E.
 * Rendered once in the root layout; the columns come from content/navigation.js.
 */
export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-mist pt-[48px] pb-[24px] text-[#141413] md:pt-[65px] md:pb-[30px]">
      <div className="relative mx-auto w-full max-w-[1440px] px-[20px] md:px-[56px]">
        <div className="grid grid-cols-2 gap-x-[16px] gap-y-[36px] md:min-h-[138px] md:grid-cols-[minmax(0,471fr)_minmax(0,328fr)_minmax(0,328fr)_minmax(0,201fr)] md:gap-0">
          <div className="col-span-2 flex max-w-[431px] flex-col items-start md:col-span-1">
            <Logo width={180} tone="dark" />
            <p className="max-w-[280px] pt-[20px] font-sans text-[15px] leading-[24px] font-normal text-[#61605e]">{TAGLINE}</p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading} className="flex flex-col">
              <h3 className="font-sans text-[14px] leading-[21px] font-medium text-[#61605e]">{col.heading}</h3>
              {col.links.map((link, i) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`font-sans text-[14px] leading-[21px] font-normal text-[#141413] transition-colors hover:text-purple ${i === 0 ? 'pt-[20px]' : 'pt-[17px]'}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="mt-[40px] border-t border-[#dbdbd8] pt-[20px] md:mt-[55px] md:pt-[24px]">
          <p className="font-sans text-[13px] leading-[20px] font-normal text-[#61605e]">© 2026 Preconfigured Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
