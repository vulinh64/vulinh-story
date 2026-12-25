// Rendered on the server only: each chapter page ships its own text, not the
// whole story. The interactive parts live in ./reader-controls.
import { ChapterFooter, ChapterImages, ChapterRail, ChapterSelect, ReaderThemeSelect, SiteTopbar, StoryFontSizeSelect, StoryWidthSelect } from './reader-controls';
import { imageForStory, storyHomePath, storyPath, type Story } from './story-data';
import './reader.css';

// The server can't know the reader's saved settings, so it renders each
// setting select at its default. This runs as the page is parsed and shows the saved values
// (put on <html> by app/layout.tsx) before first paint, rather than once React
// has loaded.
const readerSettingsScript = `for(const s of document.querySelectorAll('select[data-setting]')){const v=document.documentElement.dataset[s.dataset.setting],o=v&&[...s.options].find(o=>o.value===v);if(o)o.selected=true}`;

// ***bold italic***, **bold** and *italic*, longest marker first.
function inlineText(value: string) {
  return value
    .split(/(\*{3}[^*]+\*{3}|\*{2}[^*]+\*{2}|\*[^*]+\*)/g)
    .map((part, index) => {
      // split() puts the captured (marked) parts at the odd positions.
      if (index % 2 === 0) return part;
      if (part.startsWith('***')) {
        return (
          <strong key={index}>
            <em>{part.slice(3, -3)}</em>
          </strong>
        );
      }
      if (part.startsWith('**'))
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      return <em key={index}>{part.slice(1, -1)}</em>;
    });
}

const markdownImage = /^!\[([^\]]*)]\(([^)]+)\)$/;

// An image line is a block in the reader even when an author did not leave a
// blank line around it. Markdown previews render that line as an image; doing
// the same here keeps the authored Markdown and the site in agreement.
function markdownBlocks(body: string) {
  return body.split(/\r?\n\s*\r?\n/).flatMap((paragraph) => {
    const blocks: string[] = [];
    let lines: string[] = [];

    for (const line of paragraph.split(/\r?\n/)) {
      if (markdownImage.test(line.trim())) {
        if (lines.length) blocks.push(lines.join('\n'));
        blocks.push(line);
        lines = [];
      } else {
        lines.push(line);
      }
    }

    if (lines.length) blocks.push(lines.join('\n'));
    return blocks;
  });
}

function StoryBody({ body, storySlug }: { body: string; storySlug: string }) {
  return (
    <>
      {markdownBlocks(body).map((block, index) => {
        const text = block.trim();
        const image = text.match(markdownImage);

        if (!text) return null;
        if (text === '---') return <hr key={index} />;

        if (image) {
          const imageSrc = imageForStory(storySlug, image[2]);
          if (!imageSrc) return <p key={index}>{text}</p>;
          return (
            <figure key={index}>
              <button className="story-image-trigger" type="button">
                <img alt={image[1]} src={imageSrc} />
              </button>
            </figure>
          );
        }

        if (text.startsWith('## ')) return <h2 key={index}>{inlineText(text.slice(3))}</h2>;
        if (text.startsWith('> ')) return <blockquote key={index}>{inlineText(text.slice(2))}</blockquote>;

        return (
          <p key={index}>
            {text.split(/\r?\n/).map((line, lineIndex) => (
              <span key={lineIndex}>
                {lineIndex > 0 && <br />}
                {inlineText(line)}
              </span>
            ))}
          </p>
        );
      })}
    </>
  );
}

export default function StoryReader({
  story,
  activeSlug,
}: {
  story: Story;
  activeSlug: string;
}) {
  const { chapters } = story;
  const chapterLinks = chapters.map(({ slug, title }) => ({ slug, title, href: storyPath(story.slug, slug) }));
  const activeIndex = Math.max(0, chapters.findIndex((chapter) => chapter.slug === activeSlug));
  const activeChapter = chapters[activeIndex];

  return (
    <div className="site-shell">
      <SiteTopbar>
        <header className="site-header">
          <a className="site-name" href={storyHomePath(story.slug)}>
            {story.title}
          </a>
          <div className="reader-settings">
            <ChapterSelect chapters={chapterLinks} activeSlug={activeSlug} />
            <StoryWidthSelect />
            <StoryFontSizeSelect />
            <ReaderThemeSelect />
          </div>
          <script dangerouslySetInnerHTML={{ __html: readerSettingsScript }} />
        </header>
        <div className="rule" />
      </SiteTopbar>

      <main
        id="top"
        className="site-layout"
      >
        <ChapterRail chapters={chapterLinks} activeSlug={activeSlug} completed={story.completed} />

        <article className="story">
          <h1>{activeChapter.title}</h1>
          <div className="article-rule" />
          <ChapterImages>
            <StoryBody body={activeChapter.body} storySlug={story.slug} />
          </ChapterImages>

          <ChapterFooter>
            {activeIndex > 0 ? (
              <a href={storyPath(story.slug, chapters[activeIndex - 1].slug)}>
                ← {chapters[activeIndex - 1].title}
              </a>
            ) : <span />}
            {activeIndex < chapters.length - 1 && (
              <a href={storyPath(story.slug, chapters[activeIndex + 1].slug)}>
                {chapters[activeIndex + 1].title} →
              </a>
            )}
          </ChapterFooter>
        </article>
      </main>
    </div>
  );
}
