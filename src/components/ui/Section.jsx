/**
 * Section + Container — the page-section shell every section shares.
 *
 * <Section> is a full-width band: `relative overflow-hidden` (so corner dot grids can be clipped
 * inside it) with the section colour and the standard vertical padding from Figma
 * (80px on desktop, 56px on phones). <Container> is the 1440px content column with the 64px
 * gutters (20px on phones). Compose them:
 *
 *   <Section tone="grey">
 *     <CornerDots position="top-right" />
 *     <Container>…</Container>
 *   </Section>
 *
 * Props (Section): as (default "section"), tone: "white" | "grey" | "dark" | "black" | "smoke" | "night", padding: "default" | "none"
 * (set "none" to control the padding yourself), overflow: "hidden" (default) | "clip" (use when the
 * section holds position: sticky children — overflow: hidden would turn the section into their scroll
 * container and stop them sticking; clip still trims the corner dots), className, plus any attributes (id, ref…).
 */
const TONE = {
  white: 'bg-white',
  grey: 'bg-mist', // v2 panel colour #F9F7FA (was #F9F7FA)
  dark: 'bg-plum',
  black: 'bg-black',
  smoke: 'bg-[#f6f6f6]', // 30 Nov designs: the grey band behind "Backed by the best"
  night: 'bg-night-gradient', // 30 Nov "New dark gradient" band
}

const PADDING = {
  default: 'py-[56px] md:py-[80px]',
  none: '',
}

const OVERFLOW = {
  hidden: 'overflow-hidden',
  clip: 'overflow-clip',
}

export function Section({ as: Tag = 'section', tone = 'white', padding = 'default', overflow = 'hidden', className = '', children, ...rest }) {
  return (
    <Tag className={`relative w-full ${OVERFLOW[overflow] ?? OVERFLOW.hidden} ${TONE[tone] ?? TONE.white} ${PADDING[padding] ?? ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`relative mx-auto w-full max-w-[1440px] px-[20px] md:px-[64px] ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export default Section
