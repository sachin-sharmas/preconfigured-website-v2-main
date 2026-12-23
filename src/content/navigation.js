/**
 * Site navigation — one source of truth for the header, the mobile menu and the footer.
 * Internal routes are plain paths (rendered with next/link); pages that do not exist yet point at "#".
 */
export const NAV = [
  { label: 'AI Transformation', href: '/ai-transformation' },
  { label: 'AI Readiness', href: '/ai-readiness' },
  { label: 'Platform', href: '/platform' },
  { label: 'Customers', href: '/customers' },
  { label: 'About Us', href: '/about' },
  { label: 'Resources', href: '/resources' },
]

/** True when `pathname` is the nav item's page or one of its sub-pages (/customers/<slug>, /resources/<slug>). */
export const isActivePath = (pathname, href) =>
  href !== '#' && href !== '/' && (pathname === href || pathname?.startsWith(`${href}/`))

export const FOOTER_COLUMNS = [
  {
    heading: 'Solutions',
    links: [
      { label: 'AI Transformation', href: '/ai-transformation' },
      { label: 'AI Readiness', href: '/ai-readiness' },
      { label: 'Enterprise Platform', href: '/platform' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Customers', href: '/customers' },
      { label: 'About Us', href: '/about' },
      { label: 'Resources', href: '/resources' },
      { label: 'System Status', href: '#' }, // no target in Figma 3316:523 yet
    ],
  },
  {
    heading: 'Contact',
    links: [{ label: 'Get in Touch', href: '/get-in-touch' }],
  },
]

export const TAGLINE = 'AI Transformation for Manufacturers and Industrials'
