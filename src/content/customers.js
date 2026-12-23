import heroImage from '@/assets/figma-customers/hero-customers-v5.png'
import heroEdge from '@/assets/figma-customers/hero-customers-v5-edge.png'
import heroMobileImage from '@/assets/mobile-banners/customers-mobile-v3.png'

// Customers page copy (Figma frame 2909:2513). Keep text here, not in JSX.
// The case studies themselves are the stories in content/customer-stories.js (CaseStudies default).
export const HERO = {
  title: 'Deployed in',
  accent: 'the real world',
  image: heroImage,
  edge: heroEdge, // the picture's left edge, continued to the left on screens wider than the picture
  mobileImage: heroMobileImage, // phones only (below md): the ready-made phone banner
  alt: 'Robotic machinery behind safety barriers on a factory floor',
}

export const STORIES_HEADING = 'Field tested in complex manufacturing operations with mission critical stakes.'
