import { notFound } from 'next/navigation';
import { getImageCategories, getStory, stories, storyHomePath } from '../../../story-data';
import '../../../home.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((story) => ({ story: story.slug }));
}

export default async function ImageGallery({ params }: { params: Promise<{ story: string }> }) {
  const { story: slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();

  const galleryPath = `/story/${story.slug}/image-gallery`;
  const categories = getImageCategories(story.slug);
  return (
    <main className="gallery-page">
      <a href={storyHomePath(story.slug)}>← {story.title}</a>
      <h1>Image Gallery</h1>
      <nav className="home-options" aria-label={`${story.title} image gallery categories`}>
        {categories.map((category) => (
          <a href={`${galleryPath}/${category.slug}`} key={category.slug}>
            {category.label} <span aria-hidden="true">→</span>
          </a>
        ))}
      </nav>
    </main>
  );
}
