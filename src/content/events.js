import connectAudience from '@/assets/figma-events/event-connect-audience.jpg'
import europeLogo from '@/assets/figma-resources/event-field-service-next.png'
import dhruvKedia from '@/assets/figma-events/person-dhruv-kedia.jpg'
import sajanaWeerawardhena from '@/assets/figma-events/person-sajana-weerawardhena.jpg'
import milesSims from '@/assets/figma-events/person-miles-sims.jpg'

/**
 * Event pages — /resources/<slug> (Figma "30 Nov - New look": Event 9 2909:3917 Field Service Next Connect,
 * Event 10 2909:4284 Field Service Next Europe). Keep text here, not in JSX. Optional blocks (`people`, `dinner`)
 * only render when present. `icon` picks the line icon of a detail row: calendar | pin | people | person | clock.
 * `agenda` builds the "Add to your agenda" calendar file (times in UTC).
 */

// the roundtable copy is the same at both events
const ROUNDTABLE_TITLE = 'Turning the Installed Base Into a Growth Engine: Asset Tracking, Aftermarket Revenue and AI'
const ROUNDTABLE_BODY = {
  intro: [
    'Every plan to grow aftermarket service revenue assumes the business knows what’s installed, where it sits, and what contract covers it. Most don’t.',
    'In conversations with service leaders, we hear the same story. Only a small fraction of field assets can be linked to a customer. Few teams can say exactly what each contract covers or when it renews.',
  ],
  questionsLead: 'This roundtable is a candid peer discussion of three questions:',
  questions: [
    'How are you rebuilding asset installed base data from sources you already own, such as order history, service contracts, support cases and IoT?',
    'How are you using AI to move from reactive to predictive maintenance and prevent failures before they happen?',
    'How can AI help drive aftermarket revenue growth, from uncovered assets and maintenance plans to parts, upgrades and renewals?',
  ],
  outro: 'Attendees will leave with perspectives from peers facing the same challenges and new ideas for how AI can help solve them.',
}

export const EVENT_PAGE = {
  backLabel: 'Events',
  backHref: '/resources',
  getInTouch: 'Get in Touch',
  peopleTitle: 'Who you’ll meet',
  linkedInLabel: 'LinkedIn',
  roundtableLabel: 'Roundtable',
  agendaLabel: 'Add to your agenda',
  storiesTitle: 'Customer stories',
}

export const EVENTS = [
  {
    slug: 'field-service-next-connect',
    title: 'Field Service Next Connect',
    intro: 'Meet the Preconfigured team in Austin and see how we help manufacturers turn field service into a revenue growth engine, move to proactive maintenance, and get technicians to the right fix faster.',
    details: [
      { icon: 'calendar', text: 'November 4 to 6, 2026' },
      { icon: 'pin', text: ['Austin Marriott Downtown, Austin, TX', '304 Cesar Chavez Street'] },
      { icon: 'people', text: 'Roundtable with CEO and CTO · Wed, Nov 4' },
      { icon: 'person', text: 'Private dinner · Thu, Nov 5 · Invite only' },
    ],
    media: { kind: 'photo', image: connectAudience, alt: 'Field service leaders listening to a session at Field Service Next Connect' },
    people: [
      { name: 'Dhruv Kedia', role: 'Co-founder & CEO', image: dhruvKedia, linkedin: 'https://www.linkedin.com/in/dhruv-kedia-16b501113/' },
      { name: 'Sajana Weerawardhena', role: 'Co-founder & CTO', image: sajanaWeerawardhena, linkedin: 'https://www.linkedin.com/in/sajana-weerawardhena-621a57127/' },
      { name: 'Miles Sims', role: 'Manufacturing Industry Lead', image: milesSims, linkedin: 'https://www.linkedin.com/in/milessims/' },
    ],
    dinner: {
      label: 'Private dinner · Invite only',
      title: 'Dinner with the Preconfigured team in Austin',
      cta: 'Request an invite',
      details: [
        { icon: 'calendar', text: 'Thursday, November 5' },
        { icon: 'clock', text: '7:00–9:30 PM CT' },
        { icon: 'pin', text: 'A steakhouse a 10-minute walk from the venue' },
      ],
    },
    roundtable: {
      title: ROUNDTABLE_TITLE,
      details: [
        { icon: 'calendar', text: 'Wednesday, November 4' },
        { icon: 'clock', text: '4:00–4:50 PM CT' },
        { icon: 'people', text: 'One 45-minute session' },
        { icon: 'person', text: 'Led by Dhruv Kedia, CEO of Preconfigured and former product lead for Salesforce Field Service' },
        { icon: 'people', text: 'With Sajana Weerawardhena, CTO of Preconfigured and AI researcher with deep expertise in deploying enterprise AI applications' },
      ],
      ...ROUNDTABLE_BODY,
      // Wed Nov 4, 2026, 4:00–4:50 PM CST (UTC−6)
      agenda: { start: '20261104T220000Z', end: '20261104T225000Z', location: 'Austin Marriott Downtown, 304 Cesar Chavez Street, Austin, TX' },
    },
    ctaTitle: 'Can’t make the roundtable? Grab time with the team while we’re in Austin.',
  },
  {
    slug: 'field-service-next-europe',
    title: 'Field Service Next Europe',
    intro: 'Meet the Preconfigured team in Amsterdam and see how we help manufacturers turn field service into a revenue growth engine, move to proactive maintenance, and get technicians to the right fix faster.',
    details: [
      { icon: 'calendar', text: 'October 26–28, 2026' },
      { icon: 'pin', text: 'Hotel Okura, Amsterdam, Netherlands' },
      { icon: 'people', text: 'Roundtable with CEO Dhruv Kedia · Tue, Oct 27' },
    ],
    media: { kind: 'logo', image: europeLogo, alt: 'Field Service Next Europe' },
    roundtable: {
      title: ROUNDTABLE_TITLE,
      details: [
        { icon: 'calendar', text: 'Tuesday, October 27' },
        { icon: 'clock', text: '11:45–12:45 CET' },
        { icon: 'people', text: 'Two 25-minute sessions' },
        { icon: 'person', text: 'Led by Dhruv Kedia, CEO of Preconfigured and former product lead for Salesforce Field Service' },
      ],
      ...ROUNDTABLE_BODY,
      // Tue Oct 27, 2026, 11:45–12:45 CET (UTC+1)
      agenda: { start: '20261027T104500Z', end: '20261027T114500Z', location: 'Hotel Okura, Amsterdam, Netherlands' },
    },
    ctaTitle: 'Can’t make the roundtable? Grab time one-on-one with Dhruv while we’re in Amsterdam.',
  },
]

export function getEvent(slug) {
  return EVENTS.find((event) => event.slug === slug) ?? null
}

// the "Add to your agenda" link: a one-event iCalendar file as a data: URL
export function agendaHref(event) {
  const { start, end, location } = event.roundtable.agenda
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Preconfigured//Events//EN',
    'BEGIN:VEVENT',
    `UID:${event.slug}-roundtable@preconfigured`,
    `DTSTAMP:${start}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${event.roundtable.title} (${event.title})`,
    `LOCATION:${location.replace(/,/g, '\\,')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`
}
