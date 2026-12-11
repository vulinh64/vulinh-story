import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

// Runs before the page is painted, so a reader who hid the chapter list sees
// every chapter page with it already hidden. Keep the key in step with
// app/story-reader.tsx.
const chapterNavScript = `try{if(localStorage.getItem('story-reader:chapter-nav-hidden')==='true')document.documentElement.dataset.chapterNav='hidden'}catch(e){}`;

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script dangerouslySetInnerHTML={{ __html: chapterNavScript }} />
        {children}
      </body>
    </html>
  );
}
