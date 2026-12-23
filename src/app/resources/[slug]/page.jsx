import { notFound } from 'next/navigation'
import EventHero from '@/components/sections/EventHero.jsx'
import PeopleCards from '@/components/sections/PeopleCards.jsx'
import DinnerBand from '@/components/sections/DinnerBand.jsx'
import Roundtable from '@/components/sections/Roundtable.jsx'
import CaseStudies from '@/components/sections/CaseStudies.jsx'
import BlogArticle from '@/components/sections/BlogArticle.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import { EVENTS, EVENT_PAGE, getEvent, agendaHref } from '@/content/events.js'
import { POSTS, BLOG_PAGE, getPost } from '@/content/blog.js'

/**
 * Resource pages — /resources/<slug>: the event pages (Figma Event 9 2909:3917, Event 10 2909:4284; copy in
 * content/events.js) and the blog posts (Figma 2909:3240; copy in content/blog.js). The header renders solid here
 * (SOLID_PREFIXES in layout/Header). Unknown slugs 404.
 */
export const dynamicParams = false

export function generateStaticParams() {
  return [...EVENTS, ...POSTS].map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const event = getEvent(slug)
  if (event) return { title: event.title, description: event.intro }
  const post = getPost(slug)
  if (post) return { title: post.title, description: post.excerpt }
  return {}
}

function EventPage({ event }) {
  return (
    <>
      <main>
        <EventHero event={event} backLabel={EVENT_PAGE.backLabel} backHref={EVENT_PAGE.backHref} ctaLabel={EVENT_PAGE.getInTouch} />
        {event.people && <PeopleCards title={EVENT_PAGE.peopleTitle} people={event.people} linkedInLabel={EVENT_PAGE.linkedInLabel} />}
        {event.dinner && <DinnerBand {...event.dinner} />}
        <Roundtable
          label={EVENT_PAGE.roundtableLabel}
          agendaLabel={EVENT_PAGE.agendaLabel}
          agendaHref={agendaHref(event)}
          agendaFile={`${event.slug}-roundtable.ics`}
          roundtable={event.roundtable}
        />
        <CaseStudies title="Customer stories" intro={null} />
        <CtaBanner title={event.ctaTitle} titleWidth="max-w-[1260px]" background="bg-night-gradient" />
      </main>
    </>
  )
}

export default async function ResourcePage({ params }) {
  const { slug } = await params
  const event = getEvent(slug)
  if (event) return <EventPage event={event} />
  const post = getPost(slug)
  if (!post) notFound()
  return (
    <>
      <main>
        <BlogArticle post={post} page={BLOG_PAGE} />
        <CtaBanner background="bg-night-gradient" />
      </main>
    </>
  )
}
