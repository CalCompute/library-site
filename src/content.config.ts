// The library is read in place from WIKI (src/lib/wiki.js). No schema: frontmatter is shown as written.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defineCollection } from 'astro:content';
import { glob, type Loader, type LoaderContext } from 'astro/loaders';
import { WIKI, idOf, tooLarge, tooLargeFiles, MAX_CELLS, MAX_LINE, MAX_PARAGRAPH } from './lib/wiki.js';

// raw/ copies too large for the Markdown parser (wiki.js, tooLarge) stay out of the parse. Each still gets its
// page: the same frontmatter, and a short note in place of the body that says where the original is.
const LARGE = tooLargeFiles();
const globEscape = (s: string) => s.replace(/[*?[\]{}()!]/g, '\\$&');
const n = (x: number) => x.toLocaleString('en-US');
const note = (data: Record<string, unknown>, size: { rows: number; cells: number; line: number; paragraph: number }) => {
  const what = size.paragraph > MAX_PARAGRAPH && size.cells <= MAX_CELLS && size.line <= MAX_LINE
    ? `a block of ${n(size.paragraph)} characters with no blank line`
    : size.cells > size.line ? `a table of ${n(size.rows)} rows` : `a line of ${n(size.line)} characters`;
  const url = String(data.url || data.sourceUrl || '');
  const where = url ? `The original is at [${data.publisher || url.replace(/^\w+:\/\/([^/]+).*$/, '$1')}](${url}).` : data.original ? `The original is \`${data.original}\`, in the same folder.` : '';
  return `This copy holds ${what}, too large to show as a web page. ${where}`.trim();
};

const tree = (t: string) => {
  const files = glob({ pattern: ['**/*.md', ...(t === 'raw' ? LARGE.map((r) => '!' + globEscape(r.slice('raw/'.length))) : [])], base: `${WIKI}/${t}`, generateId: ({ entry }) => idOf(`${t}/${entry}`) });
  if (t !== 'raw') return defineCollection({ loader: files });
  const loader: Loader = {
    name: 'raw-loader',
    load: async (ctx) => {
      await files.load(ctx);
      // entryTypes is what the glob loader itself reads frontmatter with; Astro passes it to every loader.
      const md = (ctx as LoaderContext & { entryTypes: Map<string, { getEntryInfo: (p: { contents: string; fileUrl: URL }) => Promise<{ data: Record<string, unknown> }> }> }).entryTypes.get('.md')!;
      for (const rel of LARGE) {
        const abs = path.join(WIKI, rel);
        const contents = fs.readFileSync(abs, 'utf8');
        const { data } = await md.getEntryInfo({ contents, fileUrl: pathToFileURL(abs) });
        const body = note(data, tooLarge(contents)!);
        ctx.store.set({ id: idOf(rel), data, body, filePath: path.relative(fileURLToPath(ctx.config.root), abs), digest: ctx.generateDigest(contents), rendered: await ctx.renderMarkdown(body) });
      }
    },
  };
  return defineCollection({ loader });
};

export const collections = {
  wiki: tree('wiki'),
  raw: tree('raw'),
  meta: defineCollection({ loader: glob({ pattern: ['AGENTS.md', 'README.md', '.agents/skills/*/SKILL.md', '.agents/skills/*/page-formats.md'], base: WIKI }) }),
};
