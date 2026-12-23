import { notFound } from 'next/navigation'
import StoryHeader from '@/components/sections/StoryHeader.jsx'
import StoryBody from '@/components/sections/StoryBody.jsx'
import CtaBanner from '@/components/sections/CtaBanner.jsx'
import StoryOption1 from '@/components/sections/StoryOption1.jsx'
import StoryOption2 from '@/components/sections/StoryOption2.jsx'
import { STORIES, PUBLISHED_STORIES, STORY_PAGE, getStory } from '@/content/customer-stories.js'

/**
 * Customer story — /customers/<slug> (Figma "Customer- 1" 1666:34139 and its siblings): the story header
 * (← Customers, title, photo), the article with the "More customer stories" sidebar, then the shared CTA
 * banner. One page component for every story; the copy lives in content/customer-stories.js and a story
 * only gets a page once it has `sections` (the others 404 until their copy is added).
 */
export const dynamicParams = false

export function generateStaticParams() {
  return PUBLISHED_STORIES.map((story) => ({ slug: story.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const story = getStory(slug)
  if (!story?.sections) return {}
  const intro = Array.isArray(story.intro) ? story.intro[0] : story.intro
  return { title: story.headline ?? story.title, description: intro }
}

export default async function CustomerStoryPage({ params }) {
  const { slug } = await params
  const story = getStory(slug)
  if (!story?.sections || !PUBLISHED_STORIES.includes(story)) notFound()
  // the other stories in reading order, starting after the current one (the Figma sidebar order)
  const index = STORIES.indexOf(story)
  const related = [...STORIES.slice(index + 1), ...STORIES.slice(0, index)]

  // two design options are being trialled: story 1 uses option 1, story 2 option 2, the rest the original layout
  if (story.layout === 'option1') return <StoryOption1 story={story} related={related} page={STORY_PAGE} />
  if (story.layout === 'option2') return <StoryOption2 story={story} related={related} page={STORY_PAGE} />

  return (
    <>
      <StoryHeader
        title={story.headline ?? story.title}
        image={story.hero.image}
        alt={story.hero.alt}
        imagePosition={story.hero.position}
        backLabel={STORY_PAGE.backLabel}
        backHref={STORY_PAGE.backHref}
      />
      <main>
        <StoryBody story={story} related={related} moreLabel={STORY_PAGE.moreLabel} backLabel={STORY_PAGE.backLabel} backHref={STORY_PAGE.backHref} />
        <CtaBanner />
      </main>
    </>
  )
}
