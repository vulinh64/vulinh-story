export type Chapter = {
  slug: string;
  title: string;
  body: string;
};

export type StoryMetadata = {
  slug: string;
  title: string;
  description: string;
  firstChapter: string;
  completed?: boolean;
};

export type Story = StoryMetadata & {
  chapters: Chapter[];
};

export type ImageCategory = {
  slug: string;
  label: string;
  directory: string;
};

const chapterFiles = import.meta.glob('../stories/*/chapters/chapter-*.md', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const metadataFiles = import.meta.glob('../stories/*/metadata.json', {
  eager: true,
  import: 'default',
}) as Record<string, StoryMetadata>;

const imageCategoryMetadataFiles = import.meta.glob('../stories/*/images/*/metadata.json', {
  eager: true,
  import: 'default',
}) as Record<string, { label: string; slug: string }>;

export const images = import.meta.glob('../stories/*/images/**/*.{avif,jpeg,jpg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
}) as Record<string, string>;

function chapterFromFile(source: string): Chapter {
  const frontMatter = source.match(
    /^---\r?\nslug: (.+)\r?\ntitle: "(.+)"\r?\n---\r?\n/,
  );

  if (!frontMatter) throw new Error('A chapter is missing its front matter.');

  return {
    slug: frontMatter[1],
    title: frontMatter[2],
    body: source.slice(frontMatter[0].length).trim(),
  };
}

function chaptersForStory(slug: string) {
  const directory = `../stories/${slug}/chapters/`;
  return Object.entries(chapterFiles)
    .filter(([path]) => path.startsWith(directory))
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([, source]) => chapterFromFile(source));
}

export const stories: Story[] = Object.values(metadataFiles)
  .map((metadata) => ({ ...metadata, chapters: chaptersForStory(metadata.slug) }))
  .sort((left, right) => left.title.localeCompare(right.title));

export function getStory(slug: string) {
  return stories.find((story) => story.slug === slug);
}

export function storyPath(storySlug: string, chapterSlug: string) {
  return `/story/${storySlug}/${chapterSlug}`;
}

export function storyHomePath(storySlug: string) {
  return `/story/${storySlug}`;
}

export function storyGalleryPath(storySlug: string) {
  return `/story/${storySlug}/image-gallery`;
}

export function imageForStory(storySlug: string, markdownPath: string) {
  // Chapter Markdown lives in `chapters/`, so this is the one supported,
  // editor-portable image form: `../images/<category>/<filename>`.
  if (!markdownPath.startsWith('../images/')) return;
  const imageName = markdownPath.slice('../images/'.length);
  return images[`../stories/${storySlug}/images/${imageName}`];
}

export function getImageCategories(storySlug: string): ImageCategory[] {
  const prefix = `../stories/${storySlug}/images/`;
  return Object.entries(imageCategoryMetadataFiles)
    .filter(([path]) => path.startsWith(prefix))
    .map(([path, metadata]) => ({
      slug: metadata.slug,
      label: metadata.label,
      directory: path.slice(prefix.length).replace('/metadata.json', ''),
    }))
    .sort((left, right) => left.label.localeCompare(right.label));
}

export function getImageCategory(storySlug: string, categorySlug: string) {
  return getImageCategories(storySlug).find((category) => category.slug === categorySlug);
}

export type StoryImage = { src: string; name: string };

// The images of one category, in file-name order. `name` is the file name made
// readable ("leon_at-desk.png" -> "leon at desk").
export function getCategoryImages(storySlug: string, category: ImageCategory): StoryImage[] {
  const directory = `../stories/${storySlug}/images/${category.directory}/`;
  return Object.entries(images)
    .filter(([path]) => path.startsWith(directory))
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([path, src]) => ({
      src,
      name: path.split('/').pop()!.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
    }));
}
