import type { Metadata } from 'next';
import { Literata } from 'next/font/google';
import './globals.css';

// Runs before the page is painted, so a reader who hid the chapter list or
// changed the article width or text size sees every chapter page already set that way. Keep
// the keys in step with app/reader-controls.tsx.
const readerSettingsScript = `try{if(localStorage.getItem('story-reader:chapter-nav-hidden')==='true')document.documentElement.dataset.chapterNav='hidden';var w=localStorage.getItem('story-reader:story-width');if(w)document.documentElement.dataset.storyWidth=w;var f=localStorage.getItem('story-reader:story-font-size');if(f)document.documentElement.dataset.storyFontSize=f}catch(e){}`;

// Downloaded at build time and served from this site.
const literata = Literata({
  variable: '--font-literata',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
});

export const metadata: Metadata = {
  title: 'Stories',
  description: 'A collection of illustrated web novels.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={literata.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: readerSettingsScript }} />
        {children}
      </body>
    </html>
  );
}
