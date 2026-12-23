import heroImage from '@/assets/figma-resources/hero-resources-v5.png'
import heroEdge from '@/assets/figma-resources/hero-resources-v5-edge.png'
import heroMobileImage from '@/assets/mobile-banners/resources-mobile-v3.png'
import connectAudience from '@/assets/figma-events/event-connect-audience.jpg'
import europeLogo from '@/assets/figma-resources/event-field-service-next.png'
import blogImage from '@/assets/figma-resources/blog-steelworks.jpg'

/**
 * Resources page copy — Figma frame 2909:2690 "Resources" (1440×3011, "30 Nov - New look"). Keep text here, not in JSX.
 * Add new posts / events to ITEMS in the Figma order; `type` drives the filter pills and the small icon. The event and
 * blog pages themselves live in content/events.js and content/blog.js (route /resources/<slug>).
 */
export const HERO = {
  title: 'Ideas and events for',
  accent: 'front office leaders',
  image: heroImage,
  edge: heroEdge, // the picture's left edge, continued to the left on screens wider than the picture
  mobileImage: heroMobileImage, // phones only (below md): the ready-made phone banner
  alt: 'An operator working at a desk of monitoring screens in an industrial control room',
}

export const LATEST = {
  title: 'Latest from Preconfigured',
  filters: [
    { id: 'all', label: 'All' },
    { id: 'blog', label: 'Blog' },
    { id: 'event', label: 'Events' },
  ],
  items: [
    {
      id: 'field-service-next-connect',
      type: 'event',
      typeLabel: 'Event',
      meta: 'November 4–6, 2026 · Austin',
      title: 'Field Service Next Connect',
      excerpt: 'The Preconfigured team is in Austin for Field Service Next Connect: a roundtable on turning the installed base into a growth engine, and a private dinner for service leaders.',
      cta: 'View the event',
      href: '/resources/field-service-next-connect',
      image: connectAudience,
      imageFit: 'cover',
      alt: 'Field service leaders listening to a session at Field Service Next Connect',
    },
    {
      id: 'field-service-next-europe',
      type: 'event',
      typeLabel: 'Event',
      meta: 'October 26–28, 2026 · Amsterdam',
      title: 'Field Service Next Europe',
      excerpt: 'We\'re sponsoring Field Service Next Europe in Amsterdam and hosting a roundtable on turning the installed base into a growth engine. Meet with our CEO while we\'re there.',
      cta: 'View the event',
      href: '/resources/field-service-next-europe',
      image: europeLogo,
      imageFit: 'logo',
      alt: 'Field Service Next Europe',
    },
    {
      id: 'ai-for-manufacturers',
      type: 'blog',
      typeLabel: 'Blog',
      meta: 'October 19, 2026',
      title: 'AI for Manufacturers: It\'s Not Just the Factory Floor',
      excerpt: 'Most AI advice for manufacturers stops at the factory floor. Agents are now reshaping the economics of quoting, sales, service and warranty.',
      cta: 'Read the post',
      href: '/resources/ai-for-manufacturers',
      image: blogImage,
      imageFit: 'cover',
      alt: 'Two technicians in blue overalls overlooking orange machinery in a steelworks',
    },
  ],
}
