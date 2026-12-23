// Served at /stories.json: every story with links to its pages, its chapters
// and its images. Built once at build time (the site is a static export), from
// the same data as the pages, so it is always in step with them.
import {
  getCategoryImages,
  getImageCategories,
  stories,
  storyGalleryPath,
  storyHomePath,
  storyPath,
} from '../story-data';

export const dynamic = 'force-static';

export function GET() {
  return Response.json(
    stories.map((story) => ({
      slug: story.slug,
      title: story.title,
      description: story.description,
      completed: story.completed ?? false,
      url: storyHomePath(story.slug),
      galleryUrl: storyGalleryPath(story.slug),
      chapters: story.chapters.map((chapter) => ({
        slug: chapter.slug,
        title: chapter.title,
        url: storyPath(story.slug, chapter.slug),
      })),
      images: getImageCategories(story.slug).flatMap((category) =>
        getCategoryImages(story.slug, category).map((image) => ({
          url: image.src,
          name: image.name,
          category: category.slug,
          categoryLabel: category.label,
        })),
      ),
    })),
  );
}
