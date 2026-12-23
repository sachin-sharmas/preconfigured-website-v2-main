import heroImage from '@/assets/figma-platform/hero-platform-v5.png'
import heroEdge from '@/assets/figma-platform/hero-platform-v5-edge.png'
import heroMobileImage from '@/assets/mobile-banners/platform-mobile-v3.png'
import enterpriseImage from '@/assets/figma-platform/enterprise-engineers-tablet-v2.png'

// Platform page copy (Figma frame 2909:2297). Keep text here, not in JSX.
export const HERO = {
  title: 'Built for the\nenterprise.', // \n = the phone line break (a plain space from md up)
  accent: 'Proven in the field.',
  image: heroImage,
  edge: heroEdge, // the picture's left edge, continued to the left on screens wider than the picture
  mobileImage: heroMobileImage, // phones only (below md): the ready-made phone banner
  alt: 'Control desk with monitoring screens overlooking an industrial site at dusk',
}

export const ENTERPRISE = {
  title: 'Enterprise ready platform',
  image: enterpriseImage,
  alt: 'An engineer showing a tablet to a colleague in a turbine hall',
  items: [
    {
      id: 'one-platform',
      title: 'One platform',
      body: 'No separate data warehouse, orchestration tools, model APIs or evaluation tools to buy. Everything in one place. You buy the outcome, not the stack.',
    },
    {
      id: 'governance',
      title: 'Centralized governance and context',
      body: 'One layer controls and monitors data access, quality and cost.',
    },
    {
      id: 'models',
      title: 'Model optionality',
      body: "No lock in to one model vendor. Each task routes to the best model for the job. New capabilities roll in without breaking what's built.",
    },
    {
      id: 'deployment',
      title: 'Flexible deployment',
      body: 'Single tenant SaaS. Or Bring Your Own Cloud.',
    },
  ],
}

export const SECURITY = {
  title: 'Secure by design',
  badges: ['SOC 2 Type II', 'ISO 27001:2022', 'GDPR aligned'],
  items: [
    {
      id: 'data',
      icon: 'fingerprint',
      title: 'Your data stays yours',
      body: 'It stays in your systems, under your access controls. Never used to train models. Zero data retention with every AI provider.',
    },
    {
      id: 'encrypted',
      icon: 'lock',
      title: 'Encrypted end to end',
      body: 'TLS 1.2+ in transit. AES-256 at rest. Personal information redacted automatically.',
    },
    {
      id: 'governed',
      icon: 'eye',
      title: (
        <>
          Fully <br className="hidden lg:inline" />
          governed
        </>
      ),
      body: 'Every action is permissioned, logged and auditable.',
    },
    {
      id: 'certified',
      icon: 'certificate',
      title: 'Independently certified',
      body: 'SOC 2 Type II. ISO 27001:2022. GDPR aligned. Audited annually.',
    },
  ],
}
