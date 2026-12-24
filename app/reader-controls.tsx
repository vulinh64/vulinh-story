'use client';

// The interactive parts of the chapter reader. Keep this file free of imports
// from story-data: anything it imports is shipped to the browser, and
// story-data holds the text of every chapter.

import { ChevronLeft } from 'lucide-react';
import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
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

// The reader's size settings work the same way, each through its own <html>
// data attribute (e.g. data-story-width). Each size other than 100 has a
// matching rule in reader.css; the inline scripts in app/layout.tsx and
// app/story-reader.tsx apply the saved size before first paint.
type ReaderSetting = {
  label: string;
  className: string;
  /** Key in document.documentElement.dataset. */
  attribute: 'storyWidth' | 'storyFontSize';
  storageKey: string;
  sizes: string[];
};

const defaultSize = '100';

function createSizeSelect({ label, className, attribute, storageKey, sizes }: ReaderSetting) {
  const changeEvent = `${storageKey}:change`;

  const get = () => {
    const size = document.documentElement.dataset[attribute];
    return size && sizes.includes(size) ? size : defaultSize;
  };

  const subscribe = (onChange: () => void) => {
    window.addEventListener(changeEvent, onChange);
    return () => window.removeEventListener(changeEvent, onChange);
  };

  const set = (size: string) => {
    document.documentElement.dataset[attribute] = size;
    try {
      window.localStorage.setItem(storageKey, size);
    } catch {
      // Storage can be unavailable (private mode); the setting still applies.
    }
    window.dispatchEvent(new Event(changeEvent));
  };

  return function SizeSelect() {
    const size = useSyncExternalStore(subscribe, get, () => defaultSize);

    return (
      <label className={`size-select ${className}`}>
        <span>{label}</span>
        <select value={size} data-setting={attribute} onChange={(event) => set(event.target.value)}>
          {sizes.map((option) => (
            <option key={option} value={option}>{option}%</option>
          ))}
        </select>
      </label>
    );
  };
}

// Desktop only: reader.css hides it on small screens and ignores the setting.
export const StoryWidthSelect = createSizeSelect({
  label: 'Width',
  className: 'story-width',
  attribute: 'storyWidth',
  storageKey: 'story-reader:story-width',
  sizes: ['50', '75', '100', '125', '150'],
});

// Shown on every screen size.
export const StoryFontSizeSelect = createSizeSelect({
  label: 'Text',
  className: 'story-font-size',
  attribute: 'storyFontSize',
  storageKey: 'story-reader:story-font-size',
  sizes: ['50', '75', '100', '125'],
});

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

// The sticky top bar and prev/next footer stay out of the way while reading:
// they slide in when the reader scrolls up (swipes down on touch screens) and
// slide out when they scroll down again. Each also always shows at its own end
// of the page: the bar at the top, the footer at the end of the chapter.
const scrollSlack = 8;

function useShownOnScrollUp(pinnedAt: 'top' | 'end') {
  const [visible, setVisible] = useState(pinnedAt === 'top');

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let lastHeight = document.documentElement.scrollHeight;
    let frame = 0;

    const update = () => {
      frame = 0;
      // iOS rubber-band scrolling reports values past either end; clamp them.
      const height = document.documentElement.scrollHeight;
      const maxY = Math.max(0, height - window.innerHeight);
      const y = Math.min(Math.max(0, window.scrollY), maxY);
      const pinned = pinnedAt === 'top' ? y <= 2 : y >= maxY - 2;
      // A new text size or width makes the browser move the scroll position to
      // keep its place in the text. That isn't the reader scrolling.
      const reflowed = height !== lastHeight;
      lastHeight = height;

      if (pinned) setVisible(true);
      else if (reflowed) { /* Only measure from the new position. */ }
      else if (y < lastY - scrollSlack) setVisible(true);
      else if (y > lastY + scrollSlack) setVisible(false);
      else return; // Too small a move to count; keep measuring from lastY.

      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pinnedAt]);

  return visible;
}

export function SiteTopbar({ children }: { children: ReactNode }) {
  const visible = useShownOnScrollUp('top');

  return (
    <div className="site-topbar" data-hidden={!visible || undefined}>
      {children}
    </div>
  );
}

export function ChapterFooter({ children }: { children: ReactNode }) {
  const visible = useShownOnScrollUp('end');

  return (
    <footer className="chapter-footer" data-visible={visible || undefined}>
      {children}
    </footer>
  );
}
