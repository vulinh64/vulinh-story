'use client';

// The interactive parts of the chapter reader. Keep this file free of imports
// from story-data: anything it imports is shipped to the browser, and
// story-data holds the text of every chapter.

import { ChevronLeft } from 'lucide-react';
import { useState, useSyncExternalStore, type ReactNode } from 'react';
import ImageViewer, { type ViewerImage } from './image-viewer';

export type ChapterLink = { slug: string; title: string; href: string };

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

// The article width works the same way, through <html data-story-width>. Each
// size other than 100 has a matching rule in reader.css.
const storyWidths = ['50', '75', '100', '125', '150'];
const defaultStoryWidth = '100';
const storyWidthKey = 'story-reader:story-width';
const storyWidthChangeEvent = 'story-width-change';

function getStoryWidth() {
  const width = document.documentElement.dataset.storyWidth;
  return width && storyWidths.includes(width) ? width : defaultStoryWidth;
}

function subscribeStoryWidth(onChange: () => void) {
  window.addEventListener(storyWidthChangeEvent, onChange);
  return () => window.removeEventListener(storyWidthChangeEvent, onChange);
}

function setStoryWidth(width: string) {
  document.documentElement.dataset.storyWidth = width;
  try {
    window.localStorage.setItem(storyWidthKey, width);
  } catch {
    // Storage can be unavailable (private mode); the setting still applies.
  }
  window.dispatchEvent(new Event(storyWidthChangeEvent));
}

// Desktop only: reader.css hides it on small screens and ignores the setting.
export function StoryWidthSelect() {
  const width = useSyncExternalStore(subscribeStoryWidth, getStoryWidth, () => defaultStoryWidth);

  return (
    <label className="story-width">
      <span>Width</span>
      <select value={width} onChange={(event) => setStoryWidth(event.target.value)}>
        {storyWidths.map((size) => (
          <option key={size} value={size}>{size}%</option>
        ))}
      </select>
    </label>
  );
}

export function ChapterSelect({ chapters, activeSlug }: { chapters: ChapterLink[]; activeSlug: string }) {
  return (
    <label className="mobile-chapters">
      <span>Chapter</span>
      <select
        value={activeSlug}
        onChange={(event) => {
          const chapter = chapters.find(({ slug }) => slug === event.target.value);
          if (chapter) window.location.href = chapter.href;
        }}
      >
        {chapters.map((chapter) => (
          <option key={chapter.slug} value={chapter.slug}>{chapter.title}</option>
        ))}
      </select>
    </label>
  );
}

export function ChapterRail({ chapters, activeSlug, completed }: {
  chapters: ChapterLink[];
  activeSlug: string;
  completed?: boolean;
}) {
  const navHidden = useSyncExternalStore(subscribeNav, isNavHidden, () => false);

  return (
    <div className="chapter-rail">
      <aside id="chapter-nav" className="chapter-nav" aria-label="Chapters" inert={navHidden}>
        <p className="nav-label">Chapters</p>
        <nav>
          {chapters.map((chapter) => (
            <a
              className={chapter.slug === activeSlug ? 'active' : undefined}
              href={chapter.href}
              key={chapter.slug}
            >
              {chapter.title}
            </a>
          ))}
          {!completed && <span className="chapter-pending">(to be continued)</span>}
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
  );
}

// Wraps the server-rendered chapter body and opens any of its
// `.story-image-trigger` images in the viewer.
export function ChapterImages({ children }: { children: ReactNode }) {
  const [image, setImage] = useState<ViewerImage | null>(null);

  return (
    // Clicks bubble up from the image buttons, which handle the keyboard.
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      onClick={(event) => {
        const img = (event.target as Element).closest('.story-image-trigger')?.querySelector('img');
        if (img) setImage({ alt: img.alt, src: img.getAttribute('src') ?? img.src });
      }}
    >
      {children}
      <ImageViewer image={image} onClose={() => setImage(null)} />
    </div>
  );
}
