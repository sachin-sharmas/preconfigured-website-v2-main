import heroImage from '@/assets/figma-ai-transformation/hero-ai-transformation-v5.png'
import heroEdge from '@/assets/figma-ai-transformation/hero-ai-transformation-v5-edge.png'
import heroMobileImage from '@/assets/mobile-banners/ai-transformation-mobile-v3.png'
import strategistImage from '@/assets/figma-ai-transformation/team-strategists-v4.jpg'
import engineerImage from '@/assets/figma-ai-transformation/team-engineers-v4.jpg'

// AI Transformation page copy and assets (Figma frame 2909:1278). The playbook card illustrations are
// passed in from the page (they are React components).
export const HERO = {
  title: 'AI is not another',
  accent: 'system to roll out.',
  // phones only: the phone design (Figma 3603:1026) carries a longer title; \n = its line breaks
  mobileTitle: 'AI is not another\nsystem to roll out.\nIt’s a chance to',
  mobileAccent: 'rethink how\nwork gets done.',
  image: heroImage,
  edge: heroEdge, // the picture's left edge, continued to the left on screens wider than the picture
  mobileImage: heroMobileImage, // phones only (below md): the ready-made phone banner
  alt: 'Robotic arms assembling circuit boards on an automated production line',
}

export const PLAYBOOK = {
  title: 'AI demands a new playbook',
  intro: 'Most AI pilots fail to deliver ROI. The technology isn’t the problem. The approach is.',
  items: [
    {
      id: 'team',
      title: 'AI is not bought for a team',
      description:
        'Software used to belong to one team. CRM for Sales. HRIS for HRIS. Buy AI the same way and you get small wins, like a call summaries or resume screen.',
    },
    {
      id: 'work',
      title: 'AI changes how work gets done',
      description:
        'Bolt AI onto today’s process and you only speed up the old way of working. The real opportunity is to reimagine your operating model.',
    },
    {
      id: 'ongoing',
      title: 'AI is never one and done',
      description:
        'Traditional software is bought, deployed and adopted once. AI keeps changing. It needs constant evaluation to stay accurate, secure and valuable. The best model six months ago isn’t the best today.',
    },
  ],
}

export const STEPS = {
  title: 'How we drive successful AI transformations',
  steps: [
    {
      id: 'understand',
      title: 'Understand the work before changing it',
      copy: 'We start with how work actually gets done, not with a tool. We map the workflows, the systems they touch and the people involved. The best opportunities are rarely where teams expect them.',
    },
    {
      id: 'outcomes',
      title: 'Build for outcomes, not features',
      copy: 'The goal is work that actually gets done, not another assistant. We measure success by throughput, cost, revenue and customer experience. Summaries and token counts don’t count.',
    },
    {
      id: 'people',
      title: 'Bring your people along',
      copy: 'Transformation only sticks when teams adopt it. We drive change across your organization and build your team’s AI capability along the way, so each deployment makes you stronger.',
    },
  ],
}

export const TEAM = {
  title: 'A dedicated deployment team that builds with you',
  intro: 'Strategists and forward deployed engineers embed in your team. They solve one problem, prove the impact, then scale it.',
  // the outlined tags under the intro (static, not links)
  pills: ['Manufacturing expertise', 'AI expertise', 'CRM, ERP, CX system expertise'],
  // hover cards: `tint` = the side the photo's pink wash comes from, `position` = the part of the photo that stays in view
  cards: [
    {
      id: 'strategists',
      title: 'Deployment strategists',
      image: strategistImage,
      tint: 'left',
      position: 'object-bottom',
      alt: 'Two deployment strategists talking through a plan at a whiteboard',
      items: [
        'Manufacturing and front-office experts who know your workflows.',
        'Pick the use cases and build the ROI case.',
        'Drive adoption and plan what comes next.',
      ],
    },
    {
      id: 'engineers',
      title: 'Forward deployed engineers',
      image: engineerImage,
      tint: 'right',
      position: 'object-center',
      alt: 'Three engineers around a laptop beside equipment they are working on',
      items: [
        'AI engineers who build for messy, real-world environments.',
        'Ship agents and integrations in your stack.',
        'On site from first build to production.',
      ],
    },
  ],
}
