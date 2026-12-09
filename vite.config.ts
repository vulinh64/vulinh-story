import tailwindcss from '@tailwindcss/postcss';
import vinext from 'vinext';
import { defineConfig, type Plugin } from 'vite';

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === 'seatbelt';

// Keep Markdown a text module even when the RSC hot-reload pipeline requests
// the file without a ?raw query.
const chapterMarkdown: Plugin = {
  name: 'chapter-markdown',
  enforce: 'pre',
  transform(source, id) {
    if (!id.endsWith('.md')) return;
    return { code: `export default ${JSON.stringify(source)};`, map: null };
  },
};

export default defineConfig(() => {
  return {
    css: { postcss: { plugins: [tailwindcss()] } },
    server: {
      watch: {
        ...(isCodexSeatbeltSandbox
          ? { useFsEvents: false, usePolling: true }
          : {}),
      },
    },
    plugins: [
      chapterMarkdown,
      vinext(),
    ],
  };
});
