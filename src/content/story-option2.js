import heroTractorSprayer from '@/assets/figma-customers/option2/hero-tractor-sprayer-v2.jpg'

// Copy for customer story layout option 2 (layout: Figma 3006:1133 "Customer Option 2"; content: Figma 3011:2198
// "Customers Stories - Op 2, pg 2"). Keyed by story slug; StoryOption2 falls back to customer-stories.js for anything missing.
export const STORY_OPTION2_LABELS = {
  glance: 'At a glance',
}

const STORY_OPTION2 = {
  'complex-order-changes-in-six-weeks': {
    headline: 'How a $5B+ agricultural manufacturer automated complex order changes in six weeks',
    hero: {
      image: heroTractorSprayer, // Figma "Image (Tractor spraying fertilizer on a farm field)", 1600×720 source
      alt: 'An orange tractor spraying fertilizer over young crops in front of a line of trees',
      position: 'object-center',
    },
    intro: [
      'A $5B agricultural inputs manufacturer sells fertilizer and crop nutrients to some of the largest farms in North America. Its biggest customers manage tens of thousands of acres across multiple states, with dozens of farms, storage locations and delivery points.',
      'Those orders change constantly. Rain can push an application window back a week. Crop conditions change how much fertilizer a farm needs. Acreage shifts between crops. Agronomists revise their recommendations. Government programs and commodity prices change planting decisions. An order for 1,000 tons placed months earlier might need to arrive in different quantities, on different dates, at three different locations.',
    ],
    glance: [
      { label: 'Industry', value: 'Agricultural inputs' },
      { label: 'Company size', value: '$5B revenue' },
      { label: 'Systems', value: 'Salesforce, ERP, warehouse and transportation' },
      { label: 'Time to live', value: '6 weeks' },
    ],
    // sidebar order in Figma
    related: ['technician-insight-to-aftermarket-revenue', 'dealer-quote-turnaround'],
    sections: [
      {
        heading: 'The challenge',
        paragraphs: [
          'The manufacturer\'s customer care team of 100 sat in the middle of every change. A customer might email asking to move 200 tons from one farm to another, postpone a second delivery and leave the rest of the order as is.',
          'Executing that one request meant coordinating across the customer, the ERP, the warehouse, the freight provider and the sales team. Representatives spent thousands of hours a year finding the right orders, checking what had already shipped, confirming inventory and freight, updating each system and getting back to the customer.',
          'In peak season, the team was underwater. Changes took hours or days. Information was rekeyed by hand, and mistakes were expensive. Product went to the wrong location or in the wrong quantity. Trucks arrived after orders had changed. Customers rejected deliveries they could no longer store, which meant returns, redelivery costs and frustrated growers.',
          'In agriculture, late can mean worthless. If fertilizer arrives after the application window closes, delivering it correctly a week later may no longer help the farmer.',
        ],
      },
      {
        heading: 'What we built',
        paragraphs: [
          'Preconfigured\'s deployment team embedded with customer care, sales and operations to automate the order change workflow end to end.',
          'Within six weeks, the first agentic system was in production. Built on Preconfigured\'s commercial engine, it works across Salesforce, the ERP, and warehouse and transportation systems. It reads customer emails and cases, understands the requested change, finds the affected orders and shipments, and checks inventory, freight and delivery constraints.',
          'The agent then prepares the complete change for the representative: what needs to move, which systems need updating, any exceptions that need approval, and the reply to the customer. Once approved, the change runs across every system automatically.',
          'The customer care team no longer coordinates the change. They supervise it.',
        ],
        timeline: [
          { label: 'Weeks 1–2', text: 'Embedded with customer care, sales and operations' },
          { label: 'Weeks 3–4', text: 'Connected Salesforce, ERP and freight systems' },
          { label: 'Week 5', text: 'Agent drafts complete changes for review' },
          { label: 'Week 6', text: 'Live in production, changes run automatically' },
        ],
      },
      {
        heading: 'What changed',
        // `featured` is the dark card
        stats: [
          { value: '6 weeks', label: 'First solution live' },
          { value: 'Minutes', label: 'Order changes, down from hours', featured: true },
          { value: '62%', label: 'Fewer order change errors and redeliveries' },
          { value: '30%', label: 'Less manual work for customer care' },
        ],
        highlights: [
          'First solution live in 6 weeks',
          '30% less manual work for customer care',
          'Order changes completed in minutes instead of hours',
          '62% fewer order change errors and avoidable redeliveries',
          'Further savings from fewer returns, expedited shipments and freight corrections',
        ],
        // as in Figma 3011:2198 (the same closing line as story 1)
        paragraphs: [
          'Revenue that had been invisible is now in the pipeline. And knowledge that lived in a few people\'s heads now reaches the people who can act on it.',
        ],
        quote: 'The customer care team no longer coordinates the change. They supervise it.',
      },
      {
        heading: 'What\'s next',
        numbered: [
          'With order changes automated, the manufacturer is extending the same system to customer order service.',
          'Large growers can ask what\'s arriving across their locations, which deliveries are confirmed, or whether an order can be moved. The agent pulls the answer from Salesforce, the ERP and transportation systems. When the customer asks for a change, the same workflow prepares it for execution.',
          'The goal is simple. Customers describe what they need once, and the manufacturer handles everything else.',
        ],
      },
    ],
  },
}

export function getStoryOption2(slug) {
  return STORY_OPTION2[slug] ?? null
}
