import StoryReader from '../../../story-reader';
import { notFound } from 'next/navigation';
import { getStory, stories } from '../../../story-data';

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.flatMap((story) =>
    story.chapters.map((chapter) => ({ story: story.slug, slug: chapter.slug })),
  );
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ story: string; slug: string }>;
}) {
  const { story: storySlug, slug } = await params;
  const story = getStory(storySlug);
  if (!story || story.chapters.length === 0) notFound();

  const activeSlug = story.chapters.some((chapter) => chapter.slug === slug)
    ? slug
    : story.chapters[0].slug;

  return <StoryReader story={story} activeSlug={activeSlug} />;
}
