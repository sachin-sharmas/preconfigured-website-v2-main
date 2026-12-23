import StoryOption2 from '@/components/sections/StoryOption2.jsx'
import { STORIES, STORY_PAGE, getStory } from '@/content/customer-stories.js'

/**
 * /customers-option-2 — the agricultural order-changes story in layout option 2 (Figma 3006:1133), kept for
 * comparison now that /customers/complex-order-changes-in-six-weeks uses option 1 like the other stories.
 */
const SLUG = 'complex-order-changes-in-six-weeks'

export function generateMetadata() {
  const story = getStory(SLUG)
  return { title: story.headline ?? story.title }
}

export default function CustomersOption2Page() {
  const story = getStory(SLUG)
  const index = STORIES.indexOf(story)
  const related = [...STORIES.slice(index + 1), ...STORIES.slice(0, index)]
  return <StoryOption2 story={story} related={related} page={STORY_PAGE} />
}
