import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const POSTS_DIR = path.join(ROOT, 'src', 'content', 'posts');

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, out);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function assert(cond, msg) {
  if (!cond) {
    throw new Error(`VERIFICATION FAILED: ${msg}`);
  }
}

function main() {
  assert(fs.existsSync(DIST), 'dist/ directory does not exist. Run npm run build first.');

  // 1. Check required root & feed files
  const requiredFiles = [
    'index.html',
    '404.html',
    'robots.txt',
    'keybase.txt',
    'sitemap-index.xml',
    '_redirects',
    'pt/index.html',
    'en/index.html',
    'pt/about/index.html',
    'en/about/index.html',
    'pt/projects/index.html',
    'en/projects/index.html',
    'pt/talks/index.html',
    'en/talks/index.html',
    'pt/posts/index.html',
    'en/posts/index.html',
    'pt/index.xml',
    'pt/rss.xml',
    'en/index.xml',
    'en/rss.xml',
    'og/default-pt.png',
    'og/default-en.png',
    'pagefind/pagefind.js',
  ];

  for (const rel of requiredFiles) {
    assert(fs.existsSync(path.join(DIST, rel)), `Missing required built artifact: dist/${rel}`);
  }

  // 2. Verify all published posts generated their target index.html and OG image
  let postCount = 0;
  let draftCount = 0;
  for (const lang of ['pt', 'en']) {
    const dir = path.join(POSTS_DIR, lang);
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const isDraft = /^draft:\s*true\b/m.test(raw);
      if (isDraft) {
        draftCount++;
        continue;
      }
      const year = raw.match(/^year:\s*"?(\d{4})"?/m)?.[1];
      const month = raw.match(/^month:\s*"?(\d{2})"?/m)?.[1];
      const day = raw.match(/^day:\s*"?(\d{2})"?/m)?.[1];
      const slug = raw.match(/^postSlug:\s*"?([^"\r\n]+)"?/m)?.[1];
      assert(year && month && day && slug, `Missing URL fields in ${lang}/${file}`);

      const targetHtml = path.join(DIST, lang, year, month, day, slug, 'index.html');
      assert(fs.existsSync(targetHtml), `Missing post output HTML: ${targetHtml}`);

      const targetOg = path.join(DIST, 'og', lang, year, month, day, `${slug}.png`);
      assert(fs.existsSync(targetOg), `Missing post OG PNG: ${targetOg}`);
      postCount++;
    }
  }
  assert(postCount + draftCount === 173, `Expected 173 total posts (published + drafts), found ${postCount + draftCount}`);

  // 3. Verify every internal destination in dist/_redirects exists physically
  const redirects = fs.readFileSync(path.join(DIST, '_redirects'), 'utf8').split(/\r?\n/);
  let redirectChecked = 0;
  for (const line of redirects) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const parts = trimmed.split(/\s+/);
    if (parts.length < 2) continue;
    const target = parts[1];
    if (target.startsWith('/')) {
      const clean = target.replace(/^\/+/, '');
      const candidate = clean ? path.join(DIST, clean, 'index.html') : path.join(DIST, 'index.html');
      assert(fs.existsSync(candidate), `Redirect target does not exist in dist: ${target} (from ${parts[0]})`);
      redirectChecked++;
    }
  }

  // 4. Scan all built HTML files for SEO, lang, and zero legacy residue
  const htmlFiles = walkHtml(DIST);
  for (const file of htmlFiles) {
    const rel = path.relative(DIST, file);
    if (rel === 'index.html') continue;
    const html = fs.readFileSync(file, 'utf8');

    assert(!html.includes('UA-34467089-1'), `Legacy Google Analytics found in ${rel}`);
    assert(!html.includes('disqus.com'), `Legacy Disqus found in ${rel}`);
    assert(!/\{\{[<%]/.test(html), `Residual Hugo shortcode found in ${rel}`);

    if (rel.startsWith('pt/')) {
      assert(html.includes('<html lang="pt-BR"'), `Missing lang="pt-BR" in ${rel}`);
    } else if (rel.startsWith('en/')) {
      assert(html.includes('<html lang="en"'), `Missing lang="en" in ${rel}`);
    }

    assert(html.includes('<link rel="canonical"'), `Missing canonical link in ${rel}`);
    assert(html.includes('property="og:image"'), `Missing og:image in ${rel}`);
    assert(html.includes('application/ld+json'), `Missing JSON-LD in ${rel}`);
    assert(html.includes('application/rss+xml'), `Missing RSS alternate link in ${rel}`);
    assert(!html.includes('maximum-scale=1'), `Forbidden viewport zoom lock in ${rel}`);
  }

  console.log(
    `VERIFIED OK: ${postCount} published posts (${draftCount} drafts skipped), ${htmlFiles.length} HTML files, ${redirectChecked} redirect targets, RSS/Sitemap/OG/Pagefind present.`
  );
}

main();
