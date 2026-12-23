import heroImage from '@/assets/figma-about/hero-about-v5.png'
import heroEdge from '@/assets/figma-about/hero-about-v5-edge.png'
import heroMobileImage from '@/assets/mobile-banners/about-mobile-v3.png'
import foundersImage from '@/assets/figma-about/founders.jpg'
import southParkCommons from '@/assets/figma-about/logo-south-park-commons.png'
import nexus from '@/assets/figma-about/logo-nexus-venture-partners.png'

/**
 * About page copy — Figma frame 2909:1598 "About us" (1440×3789, "30 Nov - New look"). Keep text here, not in JSX.
 */
export const HERO = {
  title: 'Our story starts',
  accent: 'on the factory floor',
  image: heroImage,
  edge: heroEdge, // the picture's left edge, continued to the left on screens wider than the picture
  mobileImage: heroMobileImage, // phones only (below md): the ready-made phone banner
  alt: 'An enclosed automated machine on a factory floor',
}

export const STORY = {
  title: 'Why we started Preconfigured',
  paragraphs: [
    'Sajana grew up watching his father scale a small cosmetics manufacturer. Through a meticulous focus on the factory floor, productivity increased, year over year, bottling more shampoos, lipsticks and creams. While production increased, the new bottle neck was in commercial operations. An OE order might take weeks to quote, often ping ponging across ERPs and CRMs and the MES to close.',
    'Dhruv saw the same problem from the other side. At Salesforce, he built technology for manufacturing, industrial and energy companies. He learned that shipping the product was never the finish line. It always required navigating software, solution architecture and change management to bring value.',
    'AI is now rapidly changing the playbook for how manufacturers scale. Dhruv and Sajana are on a mission to empower them.',
  ],
}

export const FOUNDERS = {
  title: (
    <>
      Built by people who grew up
      <br className="hidden md:inline lg:hidden xl:inline" /> in manufacturing
    </>
  ),
  body: [
    'Preconfigured was founded by Dhruv Kedia and Sajana Weerawardhena. Both met at Stanford ten years ago and have worked together ever since.',
    'Sajana led the machine learning team at Robust Intelligence, acquired by Cisco, with deep expertise in training, fine tuning and deploying large language models. Dhruv was a product leader at Salesforce, where he led the Field Service product and worked closely with manufacturing, industrial and energy companies, before building enterprise AI at Robust Intelligence.',
    'Together, they founded Preconfigured to safely deploy AI across the physical industries and deliver real, measurable value.',
  ],
  image: foundersImage,
  alt: 'Preconfigured co-founders Dhruv Kedia and Sajana Weerawardhena',
}

export const EXPERTS = {
  title: (
    <>
      Built by experts in AI, manufacturing
      <br className="hidden lg:inline" /> and the front office
    </>
  ),
  intro: 'Our team brings together expertise that rarely sits in one room. Together, they understand the business, the systems and the technology.',
  items: [
    { id: 'ai', title: 'AI experts', description: 'Engineers who build and deploy AI systems in production.' },
    { id: 'manufacturing', title: 'Manufacturing experts', description: 'Industry veterans from commercial, service and operations teams at manufacturers.' },
    { id: 'systems', title: 'Front office systems experts', description: 'Salesforce and SAP specialists who know how these systems work and where they break.' },
  ],
}

export const BACKERS = {
  title: 'Backed by the best',
  intro: "Our investors and advisors include leading venture firms and executives who built and scaled the world's leading enterprise software and consulting firms.",
  logos: [
    { name: 'South Park Commons', src: southParkCommons },
    { name: 'Nexus Venture Partners', src: nexus },
  ],
  people: [
    { name: 'Jim Moffatt', role: 'Global CEO, Deloitte Consulting (Retired)' },
    { name: 'Clara Shih', role: 'Ex-CEO of Salesforce AI and Service Cloud' },
    { name: 'Scott Belsky', role: 'Ex-CSO of Adobe' },
    { name: 'Paul Daugherty', role: 'Ex-CTO of Accenture' },
  ],
}
