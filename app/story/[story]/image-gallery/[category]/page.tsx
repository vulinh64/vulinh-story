import { notFound } from 'next/navigation';
import { getImageCategories, getImageCategory, getStory, images, stories, storyGalleryPath } from '../../../../story-data';
import ImageGrid from '../../../../gallery/image-grid';
import '../../../../home.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.flatMap((story) =>
    getImageCategories(story.slug).map((category) => ({
      story: story.slug,
      category: category.slug,
    })),
  );
}

export default async function ImageGalleryCategory({ params }: {
  params: Promise<{ story: string; category: string }>;
}) {
  const { story: storySlug, category: categorySlug } = await params;
  const story = getStory(storySlug);
  const category = story && getImageCategory(story.slug, categorySlug);
  if (!story || !category) notFound();

  const directory = `../stories/${story.slug}/images/${category.directory}/`;
  return (
    <main className="gallery-page">
      <a href={storyGalleryPath(story.slug)}>← Image Gallery</a>
      <h1>{category.label}</h1>
      <ImageGrid images={Object.entries(images)
        .filter(([path]) => path.startsWith(directory))
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([path, src]) => {
          const name = path.split('/').pop()!.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');
          return { src, alt: name };
        })} />
    </main>
  );
}
