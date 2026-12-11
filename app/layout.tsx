import type { Metadata } from 'next';
import { Literata } from 'next/font/google';
import './globals.css';

// Runs before the page is painted, so a reader who hid the chapter list sees
// every chapter page with it already hidden. Keep the key in step with
// app/story-reader.tsx.
const chapterNavScript = `try{if(localStorage.getItem('story-reader:chapter-nav-hidden')==='true')document.documentElement.dataset.chapterNav='hidden'}catch(e){}`;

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
        <script dangerouslySetInnerHTML={{ __html: chapterNavScript }} />
        {children}
      </body>
    </html>
  );
}
