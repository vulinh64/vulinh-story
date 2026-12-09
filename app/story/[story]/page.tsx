import { notFound } from 'next/navigation';
import { getStory, stories, storyGalleryPath, storyPath } from '../../story-data';
import '../../home.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((story) => ({ story: story.slug }));
}

export default async function StoryHome({ params }: { params: Promise<{ story: string }> }) {
  const { story: slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();

  return (
    <main className="home-page">
      <div className="home-content">
        <a className="back-link" href="/">← Stories</a>
        <h1>{story.title}</h1>
        <p className="story-description">{story.description}</p>
        <nav className="home-options" aria-label={`Explore ${story.title}`}>
          <a href={storyPath(story.slug, story.firstChapter)}>Chapters <span aria-hidden="true">→</span></a>
          <a href={storyGalleryPath(story.slug)}>Image Gallery <span aria-hidden="true">→</span></a>
        </nav>
      </div>
    </main>
  );
}
