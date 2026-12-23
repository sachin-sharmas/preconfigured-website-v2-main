import heroImage from '@/assets/figma-ai-readiness/hero-ai-readiness-v5.png'
import heroEdge from '@/assets/figma-ai-readiness/hero-ai-readiness-v5-edge.png'
import heroMobileImage from '@/assets/mobile-banners/ai-readiness-mobile-v3.png'

// Figma frame 2909:1958 "AI Readiness". Keep text here, not in JSX.
export const HERO = {
  title: 'Modernize the\ncore systems', // \n = a line break on every screen
  accent: 'your front office runs on',
  // phones: three lines, the accent starting on the second one, right after `mobileTitle`
  mobileTitle: 'Modernize the core\nsystems',
  mobileAccent: 'your front\noffice runs on',
  description: 'AI can only work as well as the systems underneath it. We clean up, rebuild and connect your core platforms, so they’re ready for what comes next.',
  image: heroImage,
  edge: heroEdge, // the picture's left edge, continued to the left on screens wider than the picture
  mobileImage: heroMobileImage, // phones only (below md): the ready-made phone banner
  alt: 'Two engineers in hard hats and high-visibility jackets, one pointing across the site',
}

export const SYSTEMS = {
  title: (
    <>
      We know your systems. We work
      <br className="hidden md:inline" /> with them, not around them.
    </>
  ),
  items: [
    {
      id: 'experts',
      title: 'Salesforce and SAP experts',
      body: 'A Salesforce and SAP partner, with talent from both. We know how your CRM and ERP were built, and where they break.',
    },
    {
      id: 'built',
      title: 'Built on what you have',
      body: 'No rip and replace. We modernize the platforms you already run and connect them to the rest of your stack.',
    },
    {
      id: 'ai-native',
      title: 'AI native delivery',
      body: 'We use AI to analyze your org, design the solution and write the build plan. Work that used to take months now takes weeks.',
    },
  ],
}

export const LEGACY = {
  title: 'Legacy systems hold AI back',
  intro: 'Years of customization, workarounds and disconnected data make every new initiative slower and riskier.',
  items: [
    {
      id: 'debt',
      title: 'Tech debt slows everything down',
      description: 'Custom code, unused fields and duplicate automation pile up over the years. Every change takes longer and breaks more.',
    },
    {
      id: 'data',
      title: 'Bad data means bad AI',
      description: 'Duplicate accounts, inconsistent records and siloed systems feed AI the wrong answers. Clean data comes first.',
    },
    {
      id: 'disconnected',
      title: 'Disconnected systems trap the work',
      description: 'When CRM and ERP don’t talk, people rekey orders, chase status and work around the gaps. AI can’t reimagine a process that doesn’t exist.',
    },
  ],
}

// bar values (% of the track) read from the knob positions in the Figma panels
export const MODERNIZATION = {
  title: 'Salesforce modernization, built for the AI era',
  intro: 'From a full org assessment to a clean, connected platform ready for AI.',
  tabs: [
    {
      id: 'assessment',
      title: 'AI readiness assessment',
      body: 'We scan your entire Salesforce org, including metadata, custom code, automation and data quality. You get a clear view of how ready it is for AI, and what to fix first.',
      stats: [
        { label: 'Metadata', value: 75 },
        { label: 'Custom code', value: 84 },
        { label: 'Automation', value: 42 },
        { label: 'Data quality', value: 47 },
      ],
    },
    {
      id: 'readiness',
      title: 'AI readiness',
      body: 'We prepare your data, permissions and processes so AI agents can run safely on top.',
      stats: [
        { label: 'Data preparation', value: 86 },
        { label: 'Permissions and access', value: 75 },
        { label: 'Process readiness', value: 27 },
        { label: 'Agent guardrails', value: 39 },
      ],
    },
    {
      id: 'implementations',
      title: 'Implementations and migrations',
      body: 'We roll out new Salesforce clouds, redesign processes and workflows, and help move you off legacy systems.',
      stats: [
        { label: 'Cloud configuration', value: 86 },
        { label: 'Redesign processes', value: 46 },
        { label: 'Workflow', value: 25 },
      ],
    },
    {
      id: 'rebuild',
      title: 'Rebuild and simplify',
      body: 'We replace brittle custom code with standard features where we can. What remains gets rebuilt to be stable and easy to maintain.',
      stats: [
        { label: 'Code refactoring', value: 68 },
        { label: 'Standard features', value: 55 },
        { label: 'Maintainability', value: 20 },
      ],
    },
  ],
}
