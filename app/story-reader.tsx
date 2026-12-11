'use client';

import { ChevronLeft } from 'lucide-react';
import { useState, useSyncExternalStore } from 'react';
import ImageViewer, { type ViewerImage } from './image-viewer';
import { imageForStory, storyHomePath, storyPath, type Story } from './story-data';
import './reader.css';

function inlineText(value: string) {
  return value.split(/(\*[^*]+\*)/g).map((part, index) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <em key={index}>{part.slice(1, -1)}</em>
    ) : (
      part
    ),
  );
}

// The chapter list's hidden state lives on <html data-chapter-nav>, which an
// inline script in app/layout.tsx sets from localStorage before first paint.
// The CSS reads that attribute, so pages never flash the list open.
const navHiddenKey = 'story-reader:chapter-nav-hidden';
const navChangeEvent = 'chapter-nav-change';

function isNavHidden() {
  return document.documentElement.dataset.chapterNav === 'hidden';
}

function subscribeNav(onChange: () => void) {
  window.addEventListener(navChangeEvent, onChange);
  return () => window.removeEventListener(navChangeEvent, onChange);
}

function toggleNav() {
  const hidden = !isNavHidden();
  if (hidden) document.documentElement.dataset.chapterNav = 'hidden';
  else delete document.documentElement.dataset.chapterNav;
  try {
    window.localStorage.setItem(navHiddenKey, String(hidden));
  } catch {
    // Storage can be unavailable (private mode); the toggle still works.
  }
  window.dispatchEvent(new Event(navChangeEvent));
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

function StoryBody({
  body,
  storySlug,
  onImageSelect,
}: {
  body: string;
  storySlug: string;
  onImageSelect: (image: ViewerImage) => void;
}) {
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
              <button
                className="story-image-trigger"
                type="button"
                onClick={() => onImageSelect({ alt: image[1], src: imageSrc })}
              >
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
  const [viewerImage, setViewerImage] = useState<ViewerImage | null>(null);
  const navHidden = useSyncExternalStore(subscribeNav, isNavHidden, () => false);
  const activeIndex = Math.max(0, chapters.findIndex((chapter) => chapter.slug === activeSlug));
  const activeChapter = chapters[activeIndex];

  return (
    <div className="site-shell">
      <div className="site-topbar">
        <header className="site-header">
          <a className="site-name" href={storyHomePath(story.slug)}>
            {story.title}
          </a>
          <label className="mobile-chapters">
            <span>Chapter</span>
            <select
              value={activeSlug}
              onChange={(event) => {
                window.location.href = storyPath(story.slug, event.target.value);
              }}
            >
              {chapters.map((chapter) => (
                <option key={chapter.slug} value={chapter.slug}>{chapter.title}</option>
              ))}
            </select>
          </label>
        </header>
        <div className="rule" />
      </div>

      <main
        id="top"
        className="site-layout"
      >
        <div className="chapter-rail">
          <aside id="chapter-nav" className="chapter-nav" aria-label="Chapters" inert={navHidden}>
            <p className="nav-label">Chapters</p>
            <nav>
              {chapters.map((chapter) => (
                <a
                  className={chapter.slug === activeSlug ? 'active' : undefined}
                  href={storyPath(story.slug, chapter.slug)}
                  key={chapter.slug}
                >
                  {chapter.title}
                </a>
              ))}
              {!story.completed && <span className="chapter-pending">(to be continued)</span>}
            </nav>
          </aside>
          <button
            aria-controls="chapter-nav"
            aria-expanded={!navHidden}
            aria-label={navHidden ? 'Show chapters' : 'Hide chapters'}
            className="chapter-nav-toggle"
            title={navHidden ? 'Show chapters' : 'Hide chapters'}
            type="button"
            onClick={toggleNav}
          >
            <span>
              <ChevronLeft aria-hidden="true" />
            </span>
          </button>
        </div>

        <article className="story">
          <h1>{activeChapter.title}</h1>
          <div className="article-rule" />
          <StoryBody body={activeChapter.body} storySlug={story.slug} onImageSelect={setViewerImage} />

          <footer className="chapter-footer">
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
          </footer>
        </article>
      </main>

      <ImageViewer image={viewerImage} onClose={() => setViewerImage(null)} />
    </div>
  );
}
