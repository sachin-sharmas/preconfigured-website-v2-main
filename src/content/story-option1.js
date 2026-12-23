// Customer story layout "option 1" (Figma 3002:787 "Customer Option 1"), keyed by story slug. Stories 2 and 3
// take their copy and section order from Figma 3011:1677 / 3011:1448 ("Customers Stories - Op 1, pg 2 / pg 3")
// and their type and colours from story 1.
// The Figma frame rewords parts of the story, so its copy lives here; StoryOption1 falls back to the
// customer-stories.js entry for anything a story does not set.
import techniciansPowerLines from '@/assets/figma-customers/option1/technicians-power-lines-gradient.jpg' // plum gradient baked in (Figma 3002:851 at 2x)
import tractorSprayer from '@/assets/figma-customers/option1/hero-tractor-sprayer-gradient.jpg' // plum gradient baked in (Figma 3620:766 at 2x)
import robotArm from '@/assets/figma-customers/option1/hero-robot-arm.jpg'

export const STORY_OPTION1_LABELS = {
  onThisPage: 'On this page',
  moreStories: 'More customer stories',
}

export const STORY_OPTION1 = {
  'technician-insight-to-aftermarket-revenue': {
    title: 'How a $7B+ manufacturer turned technician insight into aftermarket revenue in four weeks',
    stats: [
      { value: '4 weeks', label: 'First solution live' },
      { value: '$15M', label: 'New aftermarket opportunity in a single division' },
      { value: '1M', label: 'Assets recorded by month three' },
      { value: '0', label: 'New tools to learn — it all lands in Teams' },
    ],
    image: {
      src: techniciansPowerLines,
      alt: 'Two technicians in orange helmets working on a high-voltage line from a lift platform',
    },
    intro:
      "A $7B+ power equipment manufacturer builds and sells transformers, switchgear, generators and turbines. In its generator and turbine division, every installed unit needs years of work after the sale: commissioning, inspections, preventive maintenance, repairs, upgrades and eventually replacement. That makes the aftermarket one of the division's most valuable revenue streams.",
    // `id` is the anchor the "On this page" list links to; `callout` / `quote` sit under the section text
    sections: [
      {
        id: 'the-challenge',
        heading: 'The challenge',
        paragraphs: [
          'Sales and service ran as separate worlds. Sellers negotiated service contracts that lived in SAP. Field technicians delivered the work against contracts in Salesforce Field Service. The two teams rarely spoke, and their systems never did.',
          "The most valuable knowledge sat with the technicians. They knew which assets were nearing end of life and which weren't under contract at all. None of it reached sales — and many of those technicians were nearing retirement.",
        ],
        callout: '“A site with 100 assets might have only 40 covered.”',
      },
      {
        id: 'what-we-built',
        heading: 'What we built',
        paragraphs: [
          "Preconfigured's deployment team embedded with the division's sales, service and IT teams to find the problem worth solving first: getting technician insight to sellers while the opportunity was still live.",
          'Within four weeks, the first agentic system was in production. It reads service history and technician notes, matches them against active contracts, and surfaces uncovered and at-risk assets — delivered straight into Microsoft Teams.',
        ],
        quote: {
          text: "Revenue that had been invisible is now in the pipeline. Knowledge that lived in a few people's heads now reaches the people who can act on it.",
          attribution: 'VP Sales, Generator & Turbine Division',
        },
      },
      {
        id: 'what-changed',
        heading: 'What changed',
        // `lead` is set in medium weight, the rest regular
        highlights: [
          { lead: '4 weeks', text: 'First solution live' },
          { lead: '$15M', text: 'New aftermarket opportunity in a single division' },
          { lead: '1M', text: 'Assets recorded by month three' },
          { lead: '0', text: 'New tools to learn — it all lands in Teams' },
        ],
      },
      {
        id: 'whats-next',
        heading: "What's next",
        paragraphs: [
          'Installed base tracking. Agentic workflows now capture assets in the system of record — one million recorded by the end of month three.',
          'Point of service. Technicians will generate an automatically priced quote on site and bring the right seller in to follow up.',
        ],
      },
    ],
  },

  'complex-order-changes-in-six-weeks': {
    title: 'How a $5B agricultural manufacturer automated complex order changes in six weeks',
    stats: [
      { value: '6 weeks', label: 'First solution live' },
      { value: 'Minutes', label: 'Order changes, down from hours' },
      { value: '62%', label: 'Fewer order change errors and redeliveries' },
      { value: '30%', label: 'Less manual work for customer care' },
    ],
    image: {
      src: tractorSprayer,
      alt: 'An orange tractor spraying fertilizer on a farm field in front of a line of trees',
    },
    intro: [
      'A $5B agricultural inputs manufacturer sells fertilizer and crop nutrients to some of the largest farms in North America. Its biggest customers manage tens of thousands of acres across multiple states, with dozens of farms, storage locations and delivery points.',
      'Those orders change constantly. Rain can push an application window back a week. Crop conditions change how much fertilizer a farm needs. Acreage shifts between crops. Agronomists revise their recommendations. Government programs and commodity prices change planting decisions. An order for 1,000 tons placed months earlier might need to arrive in different quantities, on different dates, at three different locations.',
    ],
    sections: [
      {
        id: 'the-challenge',
        heading: 'The challenge',
        paragraphs: [
          "The manufacturer's customer care team of 100 sat in the middle of every change. A customer might email asking to move 200 tons from one farm to another, postpone a second delivery and leave the rest of the order as is.",
          'Executing that one request meant coordinating across the customer, the ERP, the warehouse, the freight provider and the sales team. Representatives spent thousands of hours a year finding the right orders, checking what had already shipped, confirming inventory and freight, updating each system and getting back to the customer.',
          'In peak season, the team was underwater. Changes took hours or days. Information was rekeyed by hand, and mistakes were expensive. Product went to the wrong location or in the wrong quantity. Trucks arrived after orders had changed. Customers rejected deliveries they could no longer store, which meant returns, redelivery costs and frustrated growers.',
          'In agriculture, late can mean worthless. If fertilizer arrives after the application window closes, delivering it correctly a week later may no longer help the farmer.',
        ],
        callout: '“In agriculture, late can mean worthless.”',
      },
      {
        id: 'what-we-built',
        heading: 'What we built',
        paragraphs: [
          "Preconfigured's deployment team embedded with customer care, sales and operations to automate the order change workflow end to end.",
          "Within six weeks, the first agentic system was in production. Built on Preconfigured's commercial engine, it works across Salesforce, the ERP, and warehouse and transportation systems. It reads customer emails and cases, understands the requested change, finds the affected orders and shipments, and checks inventory, freight and delivery constraints.",
          'The agent then prepares the complete change for the representative: what needs to move, which systems need updating, any exceptions that need approval, and the reply to the customer. Once approved, the change runs across every system automatically.',
          'The customer care team no longer coordinates the change. They supervise it.',
        ],
        quote: {
          text: 'The customer care team no longer coordinates the change. They supervise it.',
        },
      },
      {
        id: 'what-changed',
        heading: 'What changed',
        highlights: [
          'First solution live in 6 weeks',
          '30% less manual work for customer care',
          'Order changes completed in minutes instead of hours',
          '62% fewer order change errors and avoidable redeliveries',
          'Further savings from fewer returns, expedited shipments and freight corrections',
        ],
        after: [
          "Revenue that had been invisible is now in the pipeline. And knowledge that lived in a few people's heads now reaches the people who can act on it.",
        ],
      },
      {
        id: 'whats-next',
        heading: "What's next",
        paragraphs: [
          'With order changes automated, the manufacturer is extending the same system to customer order service.',
          "Large growers can ask what's arriving across their locations, which deliveries are confirmed, or whether an order can be moved. The agent pulls the answer from Salesforce, the ERP and transportation systems. When the customer asks for a change, the same workflow prepares it for execution.",
          'The goal is simple. Customers describe what they need once, and the manufacturer handles everything else.',
        ],
      },
    ],
  },
  'dealer-quote-turnaround': {
    title: 'How a $2B+ automotive parts manufacturer cut dealer quote turnaround from a week to a day',
    stats: [
      { value: '1 day', label: 'Dealer quote turnaround, down from a week' },
      { value: '70%', label: 'Less manual work per RFQ' },
      { value: '90%+', label: 'Requested lines resolved automatically' },
      { value: '7 weeks', label: 'First solution live' },
    ],
    image: {
      src: robotArm,
      alt: 'An orange robot arm handling brake discs in an automotive parts factory',
    },
    intro: [
      'A $2B+ automotive replacement parts manufacturer sells brake systems, wheel end components, steering and suspension parts, filters, belts, bearings, ignition components, cooling system parts and more through large dealer groups and distributors across North America. Every week, its commercial teams receive large RFQs with hundreds of requested parts. Many arrive with outdated part numbers, dealer specific references and incomplete descriptions.',
      'Pricing the quote was never the hard part. Finding the right products fast enough to respond was.',
    ],
    sections: [
      {
        id: 'the-challenge',
        heading: 'The challenge',
        paragraphs: [
          'Inside sales reps spent hours working through dealer spreadsheets line by line. They searched product catalogs, checked whether part numbers had been superseded, looked up stock in the ERP, applied account pricing and assembled the final response.',
          'On a large RFQ, most of that work was routine research and reconciliation. But it still consumed experienced sales capacity and created a bottleneck every busy period.',
          'Dealers could wait up to a week for a completed quote. Reps spent less time selling. And when a part was matched incorrectly, the mistake could carry through to the order and come back as a return.',
        ],
        callout: '“A request with 300 lines might arrive with 285 already resolved.”',
      },
      {
        id: 'what-we-built',
        heading: 'What we built',
        paragraphs: [
          "Preconfigured's deployment team embedded with inside sales and product specialists to automate the work between an incoming RFQ and a finished quote.",
          "Within 7 weeks, the first agentic system was in production. Built on Preconfigured's commercial engine, it reads the dealer's email and spreadsheet, maps each request to the current product catalog, checks the ERP for availability and customer pricing, and assembles a draft quote.",
          'Anything ambiguous is set aside for review. A request with 300 lines might arrive with 285 already resolved and only 15 needing a rep or product specialist.',
          'The team no longer starts every quote from a blank spreadsheet. They start with a nearly finished one.',
        ],
        quote: {
          text: 'The team no longer starts every quote from a blank spreadsheet. They start with a nearly finished one.',
        },
      },
      {
        id: 'what-changed',
        heading: 'What changed',
        highlights: [
          'First solution live in 7 weeks',
          'Dealer quote turnaround cut from up to a week to one day',
          '70% less manual work per RFQ',
          '90%+ of requested lines resolved automatically',
        ],
        after: [
          'The commercial team now handles more dealer requests without adding headcount. Specialists spend their time on the few parts that actually need judgment.',
        ],
      },
      {
        id: 'whats-next',
        heading: "What's next",
        paragraphs: [
          'The same workflow is now moving downstream into order creation.',
          'Once a dealer accepts a quote, approved line items will flow straight into the order process instead of being rekeyed into the ERP. That removes another source of delay and error between quote and fulfillment.',
        ],
      },
    ],
  },
}

export function getStoryOption1(slug) {
  return STORY_OPTION1[slug]
}
