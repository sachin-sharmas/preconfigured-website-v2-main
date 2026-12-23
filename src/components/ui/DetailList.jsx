import { CalendarDay, MapPin, People, Person, Clock } from '@/components/ui/Icons.jsx'

const ICONS = { calendar: CalendarDay, pin: MapPin, people: People, person: Person, clock: Clock }

/**
 * DetailList — the icon + text rows of the event pages (date, venue, sessions…): 24px line icon, 24px gap,
 * Plus Jakarta Sans 400 20/24 (Figma Event 9 / Event 10). Colour comes from the parent (white on the dark bands,
 * black in the roundtable card). `items`: [{ icon: calendar | pin | people | person | clock, text: string | string[] }];
 * an array of text renders as separate lines. `gap` sets the row spacing (Tailwind class).
 */
export default function DetailList({ items = [], gap = 'gap-[16px] md:gap-[20px]', className = '' }) {
  return (
    <ul className={`flex flex-col ${gap} ${className}`}>
      {items.map((item, i) => {
        const Icon = ICONS[item.icon] ?? CalendarDay
        const lines = Array.isArray(item.text) ? item.text : [item.text]
        return (
          <li key={i} className="flex items-start gap-[16px] font-sans text-[16px] leading-[22px] font-normal md:gap-[24px] md:text-[20px] md:leading-[24px]">
            <Icon className="mt-[-1px] shrink-0 opacity-80" />
            <span className="flex flex-col">
              {lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
