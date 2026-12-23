// Served at /sitemap.xml: the home page and every story, chapter and gallery
// page. Sitemaps need full URLs, unlike stories.json. The post-build script
// (scripts/export-static-routes.mjs) saves it as a file for the static host.
import type { MetadataRoute } from 'next';
import {
  getImageCategories,
  stories,
  storyGalleryPath,
  storyHomePath,
  storyPath,
} from './story-data';

const siteUrl = 'https://story.vulinhjava.io.vn';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    ...stories.flatMap((story) => [
      storyHomePath(story.slug),
      ...story.chapters.map((chapter) => storyPath(story.slug, chapter.slug)),
      storyGalleryPath(story.slug),
      ...getImageCategories(story.slug).map(
        (category) => `${storyGalleryPath(story.slug)}/${category.slug}`,
      ),
    ]),
  ];

  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
