// Checks every page of the site for mistakes that are easy to miss by eye.
// Usage: node tests/check-site.mjs [folder ...]     (default: the whole site)
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['.git', 'node_modules', 'draft', 'tests']);
const VOID_SCHEMES = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

function pages(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (SKIP.has(entry.name)) return [];
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return pages(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

function attributes(tag) {
  const found = {};
  const body = tag.replace(/^<[\w-]+/, '').replace(/\/?>$/, '');
  for (const m of body.matchAll(/([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s]+)))?/g)) {
    found[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  }
  return found;
}

// Turns a link into a file on disk, or null when it points outside the site.
function target(link, page) {
  const path = link.split(/[?#]/)[0].trim();
  if (!path || VOID_SCHEMES.test(link)) return null;
  const file = path.startsWith('/') ? join(root, path) : resolve(dirname(page), path);
  const clean = decodeURIComponent(file);
  return existsSync(clean) && statSync(clean).isDirectory() ? join(clean, 'index.html') : clean;
}

export function check(page) {
  const problems = [];
  const source = readFileSync(page, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  // Text inside scripts can look like markup, so keep the script tag and drop its body.
  const html = source.replace(/(<script\b[^>]*>)[\s\S]*?(<\/script>)/gi, '$1$2');
  const tags = [...html.matchAll(/<([a-z][\w-]*)\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi)]
    .map((m) => ({ name: m[1].toLowerCase(), attr: attributes(m[0]) }));

  if (!tags.some((t) => t.name === 'html' && t.attr.lang)) problems.push('<html> has no lang');
  if (!/<title>\s*\S[\s\S]*?<\/title>/i.test(html)) problems.push('no page title');
  if (!tags.some((t) => t.name === 'meta' && t.attr.name === 'viewport')) problems.push('no viewport meta tag');

  const ids = new Set();
  for (const { name, attr } of tags) {
    if (attr.id) {
      if (ids.has(attr.id)) problems.push(`id "${attr.id}" is used more than once`);
      ids.add(attr.id);
    }
    if (name === 'img' && !('alt' in attr)) problems.push(`image without alt text: ${attr.src ?? '(no src)'}`);
    for (const link of [attr.href, attr.src]) {
      const file = link && target(link, page);
      if (file && !existsSync(file)) problems.push(`broken link: ${link}`);
    }
  }
  for (const { name, attr } of tags) {
    if (name === 'label' && attr.for && !ids.has(attr.for)) problems.push(`label points to a missing field: ${attr.for}`);
    // "#/..." links are in-page routes (the saree sample), not sections.
    if (name === 'a' && /^#[^/]/.test(attr.href ?? '') && !ids.has(decodeURIComponent(attr.href.slice(1)))) {
      problems.push(`link to a missing section: ${attr.href}`);
    }
  }
  return problems;
}

const folders = process.argv.slice(2).map((p) => resolve(p));
const files = (folders.length ? folders : [root]).flatMap(pages);
let total = 0;
for (const page of files) {
  const problems = check(page);
  total += problems.length;
  if (problems.length) console.log(`${relative(root, page)}\n${problems.map((p) => `  - ${p}`).join('\n')}`);
}
console.log(`${files.length} pages checked, ${total} problem${total === 1 ? '' : 's'} found`);
process.exitCode = total || !files.length ? 1 : 0;
