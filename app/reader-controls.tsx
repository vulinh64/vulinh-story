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

// Sent by every reader setting that moves the text around (the chapter list,
// width, text size), so the scroll-hiding bars can ignore the scroll jump the
// browser makes to keep the reader's place.
const layoutChangeEvent = 'reader-layout-change';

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
  window.dispatchEvent(new Event(layoutChangeEvent));
}

// The reader's settings work the same way, each through its own <html> data
// attribute (e.g. data-story-width) that rules in reader.css and globals.css
// read. The inline scripts in app/layout.tsx and app/story-reader.tsx apply
// the saved value before first paint.
type SettingOption = { value: string; label: string };

type ReaderSetting = {
  label: string;
  className: string;
  /** Key in document.documentElement.dataset. */
  attribute: 'storyWidth' | 'storyFontSize' | 'readerTheme';
  storageKey: string;
  options: SettingOption[];
  defaultValue: string;
  /** Whether a change moves the text around (see layoutChangeEvent). */
  movesText: boolean;
};

function createSettingSelect({
  label,
  className,
  attribute,
  storageKey,
  options,
  defaultValue,
  movesText,
}: ReaderSetting) {
  const changeEvent = `${storageKey}:change`;
  const values = options.map((option) => option.value);

  const get = () => {
    const value = document.documentElement.dataset[attribute];
    return value && values.includes(value) ? value : defaultValue;
  };

  const subscribe = (onChange: () => void) => {
    window.addEventListener(changeEvent, onChange);
    return () => window.removeEventListener(changeEvent, onChange);
  };

  const set = (value: string) => {
    document.documentElement.dataset[attribute] = value;
    try {
      window.localStorage.setItem(storageKey, value);
    } catch {
      // Storage can be unavailable (private mode); the setting still applies.
    }
    window.dispatchEvent(new Event(changeEvent));
    if (movesText) window.dispatchEvent(new Event(layoutChangeEvent));
  };

  return function SettingSelect() {
    const value = useSyncExternalStore(subscribe, get, () => defaultValue);

    return (
      <label className={`setting-select ${className}`}>
        <span>{label}</span>
        <select value={value} data-setting={attribute} onChange={(event) => set(event.target.value)}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>
    );
  };
}

const percentages = (sizes: string[]) => sizes.map((size) => ({ value: size, label: `${size}%` }));

// Desktop only: reader.css hides it on small screens and ignores the setting.
export const StoryWidthSelect = createSettingSelect({
  label: 'Width',
  className: 'story-width',
  attribute: 'storyWidth',
  storageKey: 'story-reader:story-width',
  options: percentages(['50', '75', '100', '125', '150']),
  defaultValue: '100',
  movesText: true,
});

// Shown on every screen size.
export const StoryFontSizeSelect = createSettingSelect({
  label: 'Text',
  className: 'story-font-size',
  attribute: 'storyFontSize',
  storageKey: 'story-reader:story-font-size',
  options: percentages(['50', '75', '100', '125']),
  defaultValue: '100',
  movesText: true,
});

// Shown on every screen size. The colours of each theme are in globals.css.
export const ReaderThemeSelect = createSettingSelect({
  label: 'Theme',
  className: 'reader-theme',
  attribute: 'readerTheme',
  storageKey: 'story-reader:theme',
  options: [
    { value: 'high-contrast', label: 'High Contrast' },
    { value: 'github', label: 'GitHub' },
    { value: 'neutral', label: 'Neutral' },
    { value: 'dark-night', label: 'Dark Night' },
  ],
  defaultValue: 'neutral',
  movesText: false,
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
    // iOS rubber-band scrolling reports values past either end; clamp them.
    const measure = () => {
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      return { y: Math.min(Math.max(0, window.scrollY), maxY), maxY };
    };

    let lastY = measure().y;
    let frame = 0;
    let settling = false;

    const update = () => {
      frame = 0;
      const { y, maxY } = measure();
      const pinned = pinnedAt === 'top' ? y <= 2 : y >= maxY - 2;

      if (pinned) setVisible(true);
      else if (settling) { /* A reader setting moved the text; not the reader. */ }
      else if (y < lastY - scrollSlack) setVisible(true);
      else if (y > lastY + scrollSlack) setVisible(false);
      else return; // Too small a move to count; keep measuring from lastY.

      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    // The browser makes its scroll jump at the next layout. Two frames later
    // it has happened, so measure from there.
    const onLayoutChange = () => {
      settling = true;
      window.requestAnimationFrame(() =>
        window.requestAnimationFrame(() => {
          settling = false;
          lastY = measure().y;
        }),
      );
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener(layoutChangeEvent, onLayoutChange);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener(layoutChangeEvent, onLayoutChange);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pinnedAt]);

  return [visible, setVisible] as const;
}

export function SiteTopbar({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useShownOnScrollUp('top');

  return (
    // Moving focus into the bar (tabbing to a link or select) shows it once.
    // Scrolling down hides it again even while a select keeps that focus,
    // which it does after a tap; holding the bar open for as long as anything
    // in it is focused would keep it on screen for the rest of the chapter.
    <div className="site-topbar" data-hidden={!visible || undefined} onFocus={() => setVisible(true)}>
      {children}
    </div>
  );
}

export function ChapterFooter({ children }: { children: ReactNode }) {
  const [visible] = useShownOnScrollUp('end');

  return (
    <footer className="chapter-footer" data-visible={visible || undefined}>
      {children}
    </footer>
  );
}
