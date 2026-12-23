import DotGrid from './DotGrid.jsx'

/**
 * CornerDots — the "Letter Dot Grid" patch that sits in a corner of most sections. Absolutely
 * positioned inside a <Section> (which is `relative overflow-hidden`), decorative only.
 *
 * Props:
 *  - position: "top-left" | "top-right" | "bottom-left" | "bottom-right"
 *  - width / height: desktop size in px (from Figma); on phones the patch is 40% wide and
 *    `phoneHeight` px tall (default: the desktop height, capped at 180px)
 *  - fade: true softens the patch with a radial mask from its corner (the Industries / SystemsMap look);
 *    false keeps the hard-edged rectangle (the CaseStudies / Workflows look)
 *  - color: dot colour (default #d6d6d6; use #d0d0d0 on grey sections)
 * The dots react to the cursor like every DotGrid (they turn into "+" marks near it).
 */
const ORIGIN = {
  'top-left': { place: 'top-0 left-0', at: '0% 0%' },
  'top-right': { place: 'top-0 right-0', at: '100% 0%' },
  'bottom-left': { place: 'bottom-0 left-0', at: '0% 100%' },
  'bottom-right': { place: 'bottom-0 right-0', at: '100% 100%' },
}

export default function CornerDots({ position = 'top-right', width = 503, height = 150, phoneHeight, fade = true, color, className = '' }) {
  const o = ORIGIN[position] ?? ORIGIN['top-right']
  const mask = fade ? `radial-gradient(ellipse 100% 100% at ${o.at}, black 40%, transparent 95%)` : undefined
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${o.place} h-[var(--dots-h)] w-[var(--dots-w)] max-md:h-[var(--dots-phone-h)] max-md:w-[40%] ${className}`}
      style={{
        '--dots-w': `${width}px`,
        '--dots-h': `${height}px`,
        '--dots-phone-h': `${phoneHeight ?? Math.min(height, 180)}px`,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    >
      <DotGrid color={color} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
