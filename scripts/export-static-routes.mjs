// vinext prerenders pages but never route handlers, so `app/stories.json/route.ts`
// would only exist on a running server. This asks the built server for each
// listed route once and writes the answer into the static output, so a static
// host serves it as a plain file. Runs after `vinext build`.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const routes = ['/stories.json', '/sitemap.xml'];

const { default: handleRequest } = await import(
  pathToFileURL(resolve('dist/server/index.js')).href
);

for (const route of routes) {
  const response = await handleRequest(new Request(`http://localhost${route}`));
  if (!response.ok) throw new Error(`${route} answered ${response.status}.`);

  const file = resolve('dist/client', `.${route}`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, Buffer.from(await response.arrayBuffer()));
  console.log(`  Wrote ${route}`);
}
