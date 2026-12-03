// Content comes from ../library-wiki at build and dev time. In `astro dev`, a file added to or removed from the wiki
// reloads src/lib/wiki.js, which lists the files once when it loads (wikiReload below).
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import remarkWiki from './src/lib/remark-wiki.mjs';

// An ingest renames and deletes files under ../library-wiki. wiki.js keeps the list it read at load, so a removed file
// fails every page until the module reloads. Touching wiki.js reloads it and all that import it, as saving it would.
const WIKI = path.resolve(process.env.WIKI_DIR || '../library-wiki');
const wikiReload = () => ({
  name: 'wiki-reload',
  apply: 'serve',
  configureServer(server) {
    const trees = ['wiki', 'raw'].map((t) => path.join(WIKI, t));
    const lib = path.resolve('src/lib/wiki.js');
    let timer;
    server.watcher.add(trees);
    const onFile = (file) => {
      if (!trees.some((t) => file.startsWith(t + path.sep))) return;
      clearTimeout(timer);
      timer = setTimeout(() => { const now = new Date(); fs.utimesSync(lib, now, now); }, 300); // one reload per ingest
    };
    for (const e of ['add', 'unlink', 'addDir', 'unlinkDir']) server.watcher.on(e, onFile);
  },
});

export default defineConfig({
  site: 'https://research.californiacompute.org',
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  markdown: { remarkPlugins: [remarkWiki], syntaxHighlight: false },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss(), wikiReload()],
    server: { fs: { allow: ['..'] } }, // the library lives in ../library-wiki
  },
});
