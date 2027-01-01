// Builds the site into dist/: copies the static pages as they are, and renders the NetEcho and Dayspan app pages
// (Markdown with front matter, in netecho/ and dayspan/) through their Liquid layouts in _apps/.
// The layouts and includes are the Jekyll ones from the old ssmalone-apps repo, rendered with liquidjs.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { Liquid } from 'liquidjs';
import { Marked } from 'marked';
import { gfmHeadingId } from 'marked-gfm-heading-id';
import { markedSmartypants } from 'marked-smartypants';
import matter from 'gray-matter';
import { load as parseYaml } from 'js-yaml';

const SITE_URL = 'https://ssmalone.net';
const OUT = 'dist';
const APPS = ['netecho', 'dayspan'];
// Top-level files and folders copied to dist/ unchanged. Everything else (node_modules, _apps, build.mjs, ...) stays out.
const STATIC = ['index.html', 'vbmail.html', 'postapprover.html', 'netecho.html', 'tumblecast.html', 'dayspan.html',
  'style.css', 'images'];

const data = {
  netecho_tools: parseYaml(readFileSync('_apps/data/netecho_tools.yml', 'utf8')),
  dayspan_tabs: parseYaml(readFileSync('_apps/data/dayspan_tabs.yml', 'utf8')),
};
const site = { time: new Date(), data, url: SITE_URL };

const liquid = new Liquid({ root: '_apps', extname: '', jekyllInclude: true, dynamicPartials: false });
// Jekyll's URL filters. The site is served from the root of ssmalone.net, so there's no base path to add.
liquid.registerFilter('relative_url', (u) => u);
liquid.registerFilter('absolute_url', (u) => SITE_URL + u);

// kramdown on GitHub Pages gives headings ids and turns quotes and dashes typographic; these two do the same.
const marked = new Marked(gfmHeadingId(), markedSmartypants());

const files = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? files(p) : [p];
});
const write = (path, text) => { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text); };

rmSync(OUT, { recursive: true, force: true });
for (const p of STATIC) cpSync(p, join(OUT, p), { recursive: true });

let pages = 0;
for (const app of APPS) {
  const layout = readFileSync(`_apps/${app}.layout.liquid`, 'utf8');
  for (const src of files(app)) {
    const rel = relative('.', src);
    const out = join(OUT, rel);
    if (src.endsWith('.md')) {
      const { data: fm, content } = matter(readFileSync(src, 'utf8'));
      const name = src.split('/').pop();
      const url = '/' + rel.replace(/index\.md$/, '').replace(/\.md$/, '.html');
      const page = { ...fm, name, url };
      // Each page's Markdown may itself use Liquid, as in Jekyll, before it becomes HTML.
      const body = marked.parse(await liquid.parseAndRender(content, { site, page }))
        // kramdown puts an image on a line of its own in a paragraph, and site.css frames it with
        // `.doc p:has(>img:only-child)`; marked leaves it bare.
        .replace(/^(<img\b[^>]*>)$/gm, '<p>$1</p>')
        // smartypants writes curly quotes, dashes and ellipses as numeric entities; use the characters, as kramdown does.
        .replace(/&#(8211|8212|8216|8217|8220|8221|8230);/g, (_, n) => String.fromCharCode(n));
      const html = fm.layout && fm.layout !== 'null'
        ? await liquid.parseAndRender(layout, { site, page, content: body })
        : body;
      write(out.replace(/\.md$/, '.html'), html);
      pages++;
    } else if (src.endsWith('.html')) {
      const { data: fm, content } = matter(readFileSync(src, 'utf8'));
      write(out, await liquid.parseAndRender(content, { site, page: { ...fm, url: '/' + rel } }));
      pages++;
    } else {
      mkdirSync(dirname(out), { recursive: true });
      cpSync(src, out);
    }
  }
}
console.log(`Built ${pages} app pages into ${OUT}/`);
