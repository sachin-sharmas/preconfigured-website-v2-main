// Card photos (home / Customers carousel): the v2 photos from Figma 2583:5243, at source resolution.
// The card photos (case-1/2/3) are cropped to exactly the framing each card has in Figma (2583:5261), which
// also keeps the generator watermark in the sources' bottom-right corner out of view; `pos` only matters
// where a card is not 537×579 (the third photo is the 579px square Figma card, shown from its left edge).
import energyTowers from '@/assets/figma-home/case-1-technicians.jpg'
import tractor from '@/assets/figma-home/case-2-tractor.jpg'
import robotArm from '@/assets/figma-home/case-3-robot-arm.jpg'
// Card photos with the plum gradient already in the image, framed as in Figma 3316:861 ("Homepage Updated");
// 1074x1158 = the 537x579 card at 2x. The plain photos above are still used for the small story thumbnails.
import energyTowersCard from '@/assets/figma-home/case-1-technicians-gradient.jpg'
import tractorCard from '@/assets/figma-home/case-2-tractor-gradient-v2.jpg'
import robotArmCard from '@/assets/figma-home/case-3-robot-arm-gradient.jpg'
// Story page photos (Figma "Customer- n" frames, extracted from the SVG export at source resolution)
import techniciansPowerLines from '@/assets/figma-customers/story-technicians-power-lines.jpg'
import tractorField from '@/assets/figma-customers/story-tractor-field.jpg'
import robotArmLine from '@/assets/figma-customers/story-robot-arm.jpg'

/**
 * Customer stories — one entry per case study. The list drives the home / Customers carousel
 * (CaseStudies), the "More customer stories" sidebar and the story pages at /customers/<slug>
 * (app/customers/[slug]). A story gets its own page once it has `hero` + `intro` + `sections`;
 * until then its card links to `href` as given ("#").
 *
 * Fields: `title` is the card / sidebar text (the user-tuned home copy); `headline` (optional) is the
 * page H1 when the Figma story frame words it differently. `intro` is a string or a list of paragraphs;
 * paragraph breaks inside a section are separate strings; `highlights` are the grey check chips under
 * "What changed"; `hero.position` is the object-position class for the 1312×579 crop.
 * Copy: story 1 = Figma 1666:34139 "Customer- 1" (1440×3929), story 2 = 1689:34649 "Customer- 2" (1440×4060),
 * story 3 = 1694:34893 "Customer- 3" (1440×3802).
 */
export const STORIES = [
  {
    slug: 'technician-insight-to-aftermarket-revenue',
    layout: 'option1', // Figma 3002:787 "Customer story — option 1"
    title: 'How a $7B+ manufacturer turned technician insight into aftermarket revenue in four weeks',
    image: energyTowers,
    cardImage: energyTowersCard,
    pos: 'object-center',
    thumbPosition: 'object-[60%_50%]',
    alt: 'Technicians repairing a high-voltage line from a lift',
    href: '/customers/technician-insight-to-aftermarket-revenue',
    hero: {
      image: techniciansPowerLines,
      alt: 'Two technicians in orange helmets working on a high-voltage line from a lift platform',
    },
    intro:
      'A $7B+ power equipment manufacturer builds and sells transformers, switchgear, generators and turbines. In its generator and turbine division, every installed unit needs years of work after the sale: commissioning, inspections, preventive maintenance, repairs, upgrades and eventually replacement. Much of that work is sold as service contracts alongside the equipment, which makes the aftermarket one of the division\'s most valuable revenue streams.',
    sections: [
      {
        heading: 'The challenge',
        paragraphs: [
          'Sales and service ran as separate worlds. Sellers negotiated service contracts that lived in SAP. Field technicians delivered the work against contracts in Salesforce Field Service. The two teams rarely spoke, and their systems never did.',
          'The most valuable knowledge sat with the technicians. Many had visited the same customer sites for years and had earned deep trust. They knew which assets were nearing end of life, which needed more frequent servicing, and which weren\'t under contract at all. A site with 100 assets might have only 40 covered, with the rest unserviced and unrecorded. Some of this reached Salesforce Field Service as notes. None of it reached sales. And many of those technicians were nearing retirement, faster than new hires could be trained.',
        ],
      },
      {
        heading: 'What we built',
        paragraphs: [
          'Preconfigured\'s deployment team embedded with the division\'s sales, service and IT teams to find the problem worth solving first: getting technician insight to sellers while the opportunity was still live.',
          'Within four weeks, the first agentic system was in production. Built on Preconfigured\'s platform, it works across SAP and Salesforce Field Service. It reads service history and technician notes, matches them against active contracts, and surfaces uncovered and at risk assets. Each opportunity arrives with the specifics a seller needs: the customer, the assets involved, the estimated value and the right contact to call.',
          'Building it was only half the work. The team worked alongside sales leadership to drive adoption across the division, and delivered every opportunity straight into Microsoft Teams, where sellers already work. No new tool to learn. Just a clear next action, at the right moment.',
        ],
      },
      {
        heading: 'What changed',
        highlights: [
          'First solution live in 4 weeks',
          '$15M in new aftermarket opportunity identified in a single division',
          'Opportunities delivered inside Microsoft Teams, ready to act on',
          'Technician knowledge captured before it walks out the door',
        ],
        paragraphs: [
          'Revenue that had been invisible is now in the pipeline. And knowledge that lived in a few people\'s heads now reaches the people who can act on it.',
        ],
      },
      {
        heading: 'What\'s next',
        paragraphs: [
          'With the first use case proven, the work is expanding in two directions.',
          'Installed base tracking. The client estimates tens of millions of assets in the field are untracked. Agentic workflows now capture them in the system of record, and by the end of month three, one million assets had been recorded.',
          'Point of service. Customers trust their technician more than any salesperson. When a technician recommends more frequent servicing, customers listen. The next phase lets technicians generate an automatically priced quote on site, deliver it on the spot, and bring the right seller in to follow up.',
        ],
      },
    ],
  },
  {
    // Figma frame 1689:34649 "Customer- 2" (1440×4060)
    slug: 'complex-order-changes-in-six-weeks',
    layout: 'option1', // Figma 3011:1677 "Customers Stories - Op 1, pg 2" (the option-2 version lives at /customers-option-2)
    title: 'How a $5B+ agricultural manufacturer automated complex order changes in six weeks',
    headline: 'How a $5B+ agricultural manufacturer automated complex order changes in six weeks',
    image: tractor,
    cardImage: tractorCard,
    pos: 'object-center',
    alt: 'Tractor working a field',
    href: '/customers/complex-order-changes-in-six-weeks',
    hero: {
      image: tractorField,
      alt: 'An orange tractor spraying a field in front of a line of trees',
      position: 'object-[50%_100%]',
    },
    intro: [
      'A $5B agricultural inputs manufacturer sells fertilizer and crop nutrients to some of the largest farms in North America. Its biggest customers manage tens of thousands of acres across multiple states, with dozens of farms, storage locations and delivery points.',
      'Those orders change constantly. Rain can push an application window back a week. Crop conditions change how much fertilizer a farm needs. Acreage shifts between crops. Agronomists revise their recommendations. Government programs and commodity prices change planting decisions. An order for 1,000 tons placed months earlier might need to arrive in different quantities, on different dates, at three different locations.',
    ],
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
      },
      {
        heading: 'What changed',
        highlights: [
          'First solution live in 6 weeks',
          '30% less manual work for customer care',
          'Order changes completed in minutes instead of hours',
          '62% fewer order change errors and avoidable redeliveries',
          'Further savings from fewer returns, expedited shipments and freight corrections',
        ],
        // the Figma frame repeats the first story's closing line here; swap it once the real copy arrives
        paragraphs: [
          'Revenue that had been invisible is now in the pipeline. And knowledge that lived in a few people\'s heads now reaches the people who can act on it.',
        ],
      },
      {
        heading: 'What\'s next',
        paragraphs: [
          'With order changes automated, the manufacturer is extending the same system to customer order service.',
          'Large growers can ask what\'s arriving across their locations, which deliveries are confirmed, or whether an order can be moved. The agent pulls the answer from Salesforce, the ERP and transportation systems. When the customer asks for a change, the same workflow prepares it for execution.',
          'The goal is simple. Customers describe what they need once, and the manufacturer handles everything else.',
        ],
      },
    ],
  },
  {
    // Figma frame 1694:34893 "Customer- 3" (1440×3802)
    slug: 'dealer-quote-turnaround',
    layout: 'option1', // Figma 3011:1448 "Customers Stories - Op 1, pg 3"
    title: 'How a $2B+ automotive parts manufacturer cut dealer quote turnaround from a week to a day',
    image: robotArm,
    cardImage: robotArmCard,
    pos: 'object-left',
    alt: 'Industrial robot arm on a production line',
    href: '/customers/dealer-quote-turnaround',
    hero: {
      image: robotArmLine,
      alt: 'An orange industrial robot arm lifting a brake disc over a production line',
      position: 'object-[50%_72%]',
    },
    intro: [
      'A $2B+ automotive replacement parts manufacturer sells brake systems, wheel end components, steering and suspension parts, filters, belts, bearings, ignition components, cooling system parts and more through large dealer groups and distributors across North America. Every week, its commercial teams receive large RFQs with hundreds of requested parts. Many arrive with outdated part numbers, dealer specific references and incomplete descriptions.',
      'Pricing the quote was never the hard part. Finding the right products fast enough to respond was.',
    ],
    sections: [
      {
        heading: 'The challenge',
        paragraphs: [
          'Inside sales reps spent hours working through dealer spreadsheets line by line. They searched product catalogs, checked whether part numbers had been superseded, looked up stock in the ERP, applied account pricing and assembled the final response.',
          'On a large RFQ, most of that work was routine research and reconciliation. But it still consumed experienced sales capacity and created a bottleneck every busy period.',
          'Dealers could wait up to a week for a completed quote. Reps spent less time selling. And when a part was matched incorrectly, the mistake could carry through to the order and come back as a return.',
        ],
      },
      {
        heading: 'What we built',
        paragraphs: [
          'Preconfigured\'s deployment team embedded with inside sales and product specialists to automate the work between an incoming RFQ and a finished quote.',
          'Within 7 weeks, the first agentic system was in production. Built on Preconfigured\'s commercial engine, it reads the dealer\'s email and spreadsheet, maps each request to the current product catalog, checks the ERP for availability and customer pricing, and assembles a draft quote.',
          'Anything ambiguous is set aside for review. A request with 300 lines might arrive with 285 already resolved and only 15 needing a rep or product specialist.',
          'The team no longer starts every quote from a blank spreadsheet. They start with a nearly finished one.',
        ],
      },
      {
        heading: 'What changed',
        highlights: [
          'First solution live in 7 weeks',
          'Dealer quote turnaround cut from up to a week to one day',
          '70% less manual work per RFQ',
          '90%+ of requested lines resolved automatically',
        ],
        paragraphs: [
          'The commercial team now handles more dealer requests without adding headcount. Specialists spend their time on the few parts that actually need judgment.',
        ],
      },
      {
        heading: 'What\'s next',
        paragraphs: [
          'The same workflow is now moving downstream into order creation.',
          'Once a dealer accepts a quote, approved line items will flow straight into the order process instead of being rekeyed into the ERP. That removes another source of delay and error between quote and fulfillment.',
        ],
      },
    ],
  },
]

/** The stories that have a page of their own. */
export const PUBLISHED_STORIES = STORIES.filter((story) => Boolean(story.sections) && story.linked !== false)

export function getStory(slug) {
  return STORIES.find((story) => story.slug === slug)
}

/** Label of the "← Customers" link above the title and of the sidebar. */
export const STORY_PAGE = {
  backLabel: 'Customers',
  backHref: '/customers',
  moreLabel: 'More customer stories',
}
