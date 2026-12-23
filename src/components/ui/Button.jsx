import Link from 'next/link'
import { ArrowRight } from './Icons.jsx'

/**
 * Button — the pill button from Figma v2 (2347:1433): 44px tall, fully rounded, 20px side padding,
 * 16px arrow. Two type sizes: `size="md"` Plus Jakarta Sans 500 20px/24px -0.01em with a 20px gap (header,
 * CTA banner) and `size="sm"` 14px/20px with an 8px gap (hero, form submit, compact uses); phones use
 * 40px tall / 14px for both. `font="display"` switches the label to Plus Jakarta Sans 500 18px/24px
 * (the "Read the story" pill on the case study cards).
 * Height is the same for every size, font and variant: 44px from 768px up, 40px on phones (only the
 * label size and side padding differ), so every CTA on the site lines up.
 * The arrow nudges right on hover; colours fade over 0.3s. No gradients (the old plum → purple → rose
 * hover gradient is retired site-wide). `variant`:
 *  - "default" / "inverse" / "headerSolid": plum (#2C0E37) pill, white text; hover = no fill, 1px plum outline, plum text
 *  - "headerOnDark": white pill, plum text; same hover
 *  - "plain": mist (#F9F7FA) pill with black text; hover = solid plum with white text (case study cards)
 *  - "onDark": transparent pill with a 1px white outline; hover turns it white with plum text (CTA banner, mobile menu)
 *  - "onDarkPlain": white pill with plum text; hover = no fill, 1px white outline, white text (dark photo heroes)
 *  - "outline": white pill with a 1px plum outline; hover = solid plum with white text
 *  - "hero": the home hero banner button; plum pill, hover = mist pill with a 1px plum outline and plum text
 */
const SIZE = {
  md: 'h-[40px] gap-[8px] px-[16px] text-[14px] leading-[20px] md:h-[44px] md:gap-[20px] md:px-[20px] md:text-[20px] md:leading-[24px] md:tracking-[-0.01em]',
  sm: 'h-[40px] gap-[8px] px-[16px] text-[14px] leading-[20px] md:h-[44px] md:px-[22px]',
}

const FONT = {
  sans: 'font-sans',
  // "Read the story": Plus Jakarta Sans 500 18px/24px -0.01em, 12px gap
  display: 'font-display md:gap-[12px] md:px-[20px] md:text-[18px] md:leading-[24px] md:tracking-[-0.01em]',
}

const VARIANT = {
  default: 'bg-plum text-white hover:bg-transparent hover:text-plum hover:shadow-[inset_0_0_0_1px_#2c0e37]',
  plain: 'bg-mist text-black hover:bg-plum hover:text-mist',
  onDark: 'bg-transparent text-white shadow-[inset_0_0_0_1px_#fff] hover:bg-white hover:text-plum',
  onDarkPlain: 'bg-white text-plum hover:bg-transparent hover:text-white hover:shadow-[inset_0_0_0_1px_#fff]',
  inverse: 'bg-plum text-white hover:bg-transparent hover:text-plum hover:shadow-[inset_0_0_0_1px_#2c0e37]',
  outline: 'bg-white text-plum shadow-[inset_0_0_0_1px_#2c0e37] hover:bg-plum hover:text-white',
  // home hero banner only (image-1.png): plum pill; hover = mist #F9F7FA pill with a 1px plum outline and plum text
  hero: 'bg-plum text-mist hover:bg-mist hover:text-plum hover:shadow-[inset_0_0_0_1px_#2c0e37]',
  // header only: hover = no fill, 1px plum outline and plum text (the hero banner hover without its mist fill)
  headerSolid: 'bg-plum text-white hover:bg-transparent hover:text-plum hover:shadow-[inset_0_0_0_1px_#2c0e37]',
  headerOnDark: 'bg-white text-plum hover:bg-transparent hover:text-plum hover:shadow-[inset_0_0_0_1px_#2c0e37]',
}

// internal routes ("/…") use next/link so they navigate client-side; anchors and external URLs stay plain <a>;
// `as="button"` renders a real <button> (e.g. a form's submit) with the same look
export default function Button({ as, href = '/get-in-touch', children = 'Get in Touch', size = 'md', variant = 'default', font = 'sans', className = '', ...rest }) {
  const isButton = as === 'button'
  // `as="span"` renders the same pill as plain, non-interactive text (e.g. a story that has no page yet)
  const isStatic = as === 'span'
  const Tag = isStatic ? 'span' : isButton ? 'button' : href.startsWith('/') ? Link : 'a'
  return (
    <Tag
      {...(isStatic ? { 'aria-disabled': 'true', ...rest } : isButton ? { type: 'submit', ...rest } : { href, ...rest })}
      className={`group inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full font-medium whitespace-nowrap transition-[color,background-color,box-shadow] duration-300 ${VARIANT[variant] ?? VARIANT.default} ${SIZE[size] ?? SIZE.md} ${FONT[font] ?? FONT.sans} ${className}`}
    >
      {children}
      <ArrowRight size={16} className="shrink-0 transition-transform duration-300 group-hover:translate-x-[3px]" />
    </Tag>
  )
}
