import fs from 'node:fs';
import path from 'node:path';
import toml from 'smol-toml';
import yaml from 'js-yaml';

const LEGACY_DIR = '/tmp/fernandoike-hugo-legacy';
const ROOT = process.cwd();
const OUT_POSTS = path.join(ROOT, 'src', 'content', 'posts');
const OUT_IMAGES = path.join(ROOT, 'public', 'images');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function hugoUrlize(input) {
  if (!input) return '';
  return String(input)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\s-_.]/g, ' ')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parsePost(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const trimmed = raw.replace(/^\uFEFF/, '');

  let fm = {};
  let body = '';
  let rawDate = '';

  if (trimmed.startsWith('+++')) {
    const endIdx = trimmed.indexOf('\n+++', 3);
    if (endIdx === -1) throw new Error(`Missing closing +++ in ${filePath}`);
    const fmStr = trimmed.slice(3, endIdx).trim();
    body = trimmed.slice(endIdx + 4).replace(/^\r?\n/, '');
    // Extract raw date string before TOML turns it into Date
    const dateMatch = fmStr.match(/^date\s*=\s*["']?([^"'\r\n]+)["']?/m);
    if (dateMatch) rawDate = dateMatch[1].trim();
    fm = toml.parse(fmStr);
  } else if (trimmed.startsWith('---')) {
    const endIdx = trimmed.indexOf('\n---', 3);
    if (endIdx === -1) throw new Error(`Missing closing --- in ${filePath}`);
    const fmStr = trimmed.slice(3, endIdx).trim();
    body = trimmed.slice(endIdx + 4).replace(/^\r?\n/, '');
    const dateMatch = fmStr.match(/^date\s*:\s*["']?([^"'\r\n]+)["']?/m);
    if (dateMatch) rawDate = dateMatch[1].trim();
    fm = yaml.load(fmStr) || {};
  } else {
    throw new Error(`Unknown frontmatter delimiter in ${filePath}`);
  }

  if (!rawDate && fm.date) {
    rawDate = fm.date instanceof Date ? fm.date.toISOString() : String(fm.date);
  }

  const ymd = rawDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!ymd) {
    throw new Error(`Could not extract YYYY-MM-DD from date "${rawDate}" in ${filePath}`);
  }

  return {
    fm,
    body,
    rawDate,
    year: ymd[1],
    month: ymd[2],
    day: ymd[3],
  };
}

function transformBody(body, gistFiles) {
  let out = body;

  // Fix spaces right after '(' in markdown image/link syntax: ![]( /images/...)
  out = out.replace(/(!?\[[^\]]*\])\(\s+([^)]+)\)/g, '$1($2)');

  // Replace protocol-relative // urls inside src= or href=
  out = out.replace(/(src|href)=(["'])\/\//gi, '$1=$2https://');

  // Shortcode: speakerdeck
  out = out.replace(/\{\{[<%]\s*speakerdeck\s+"?([a-zA-Z0-9_-]+)"?\s*[%>]\}\}/g, (_, id) => {
    return `\n<div class="embed-frame embed-slides">\n  <iframe src="https://speakerdeck.com/player/${id}" title="Apresentação no SpeakerDeck" loading="lazy" allowfullscreen></iframe>\n  <p class="embed-caption"><a href="https://speakerdeck.com/player/${id}" target="_blank" rel="noopener noreferrer">Abrir slides no SpeakerDeck</a></p>\n</div>\n`;
  });

  // Shortcode: youtube
  out = out.replace(/\{\{[<%]\s*youtube\s+"?([a-zA-Z0-9_-]+)"?\s*[%>]\}\}/g, (_, id) => {
    return `\n<div class="embed-frame embed-video">\n  <iframe src="https://www.youtube-nocookie.com/embed/${id}" title="Vídeo no YouTube" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>\n</div>\n`;
  });

  // Shortcode: twitch
  out = out.replace(/\{\{[<%]\s*twitch\s+"?([a-zA-Z0-9_-]+)"?\s*[%>]\}\}/g, (_, id) => {
    return `\n<div class="embed-frame embed-video">\n  <iframe src="https://player.twitch.tv/?video=${id}&parent=www.fernandoike.com" title="Vídeo na Twitch" loading="lazy" allowfullscreen></iframe>\n  <p class="embed-caption"><a href="https://www.twitch.tv/videos/${id}" target="_blank" rel="noopener noreferrer">Assistir na Twitch</a></p>\n</div>\n`;
  });

  // Shortcode: anchor
  out = out.replace(/\{\{[<%]\s*anchor\s+"?([^"\s%>]+)"?\s*[%>]\}\}/g, (_, id) => {
    return `\n<div class="embed-frame embed-audio">\n  <iframe src="https://podcasters.spotify.com/pod/show/pontocafe/embed/episodes/${id}" title="Episódio de Podcast" loading="lazy" height="102"></iframe>\n</div>\n`;
  });

  // Shortcode: gist user id "filename"
  out = out.replace(
    /\{\{[<%]\s*gist\s+([^\s]+)\s+([^\s]+)(?:\s+"([^"]+)")?\s*[%>]\}\}/g,
    (_, user, gistId, filename) => {
      if (filename && gistFiles && gistFiles[filename]) {
        const ext = path.extname(filename).replace('.', '') || 'text';
        const code = gistFiles[filename].content || '';
        const gistUrl = `https://gist.github.com/${user}/${gistId}#file-${filename.replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase()}`;
        return `\n\`\`\`${ext} title="${filename}"\n${code.trimEnd()}\n\`\`\`\n\n*Gist: [${filename}](${gistUrl})*\n`;
      }
      return `\n<p><a href="https://gist.github.com/${user}/${gistId}" target="_blank" rel="noopener noreferrer">Ver código no GitHub Gist</a></p>\n`;
    }
  );

  // Clean up legacy <p center> invalid HTML attribute
  out = out.replace(/<p\s+center>/gi, '<p class="embed-center">');

  // Assert no residual Hugo shortcodes
  const residual = out.match(/\{\{[<%][^}>%]*[%>]\}\}/g);
  if (residual) {
    throw new Error(`Unconverted Hugo shortcodes remaining: ${residual.join(', ')}`);
  }

  return out;
}

function loadLegacyRedirects() {
  const file = path.join(LEGACY_DIR, 'content', '_redirects');
  if (!fs.existsSync(file)) return [];
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  const rules = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const parts = trimmed.split(/\s+/);
    if (parts.length >= 2) {
      rules.push({ from: parts[0], to: parts[1] });
    }
  }
  return rules;
}

function similarity(a, b) {
  const sa = new Set(a.split('-').filter(Boolean));
  const sb = new Set(b.split('-').filter(Boolean));
  let inter = 0;
  for (const x of sa) if (sb.has(x)) inter++;
  return inter / Math.max(sa.size, sb.size, 1);
}

function main() {
  ensureDir(path.join(OUT_POSTS, 'pt'));
  ensureDir(path.join(OUT_POSTS, 'en'));
  ensureDir(OUT_IMAGES);

  // Copy static images
  const legacyImagesDir = path.join(LEGACY_DIR, 'static', 'images');
  let imgCount = 0;
  for (const file of fs.readdirSync(legacyImagesDir)) {
    fs.copyFileSync(path.join(legacyImagesDir, file), path.join(OUT_IMAGES, file));
    imgCount++;
  }

  // Copy keybase.txt
  const keybaseSrc = path.join(LEGACY_DIR, 'content', 'keybase.txt');
  if (fs.existsSync(keybaseSrc)) {
    fs.copyFileSync(keybaseSrc, path.join(ROOT, 'public', 'keybase.txt'));
  }

  // Load gist content if cached
  let gistFiles = null;
  if (fs.existsSync('/tmp/gist-90014128.json')) {
    gistFiles = JSON.parse(fs.readFileSync('/tmp/gist-90014128.json', 'utf8'));
  }

  const legacyRedirects = loadLegacyRedirects();
  // Map YYYY/MM/DD -> [{ from, slug }]
  const legacyByYmd = new Map();
  for (const r of legacyRedirects) {
    const m = r.to.match(/^\/pt\/(\d{4}\/\d{2}\/\d{2})\/([^/]+)\/?$/);
    if (m) {
      if (!legacyByYmd.has(m[1])) legacyByYmd.set(m[1], []);
      legacyByYmd.get(m[1]).push({ from: r.from, slug: m[2] });
    }
  }

  const langs = [
    { dir: 'portuguese', code: 'pt' },
    { dir: 'english', code: 'en' },
  ];

  const usedUrls = new Set();
  const validPostUrls = new Set();
  const validTags = new Map([['pt', new Set()], ['en', new Set()]]);
  const validCategories = new Map([['pt', new Set()], ['en', new Set()]]);
  const extraRedirects = [];
  let totalMigrated = 0;

  for (const { dir, code } of langs) {
    const srcDir = path.join(LEGACY_DIR, 'content', dir, 'post');
    const files = fs.readdirSync(srcDir).filter((f) => f.endsWith('.md')).sort();

    for (const file of files) {
      const fullPath = path.join(srcDir, file);
      const parsed = parsePost(fullPath);
      const title = String(parsed.fm.title || file.replace(/\.md$/, '')).trim();
      let postSlug = hugoUrlize(title);

      // Reconcile PT slug against _redirects if a post existed on the same date
      const ymdKey = `${parsed.year}/${parsed.month}/${parsed.day}`;
      if (code === 'pt' && legacyByYmd.has(ymdKey)) {
        const candidates = legacyByYmd.get(ymdKey);
        let best = null;
        let bestScore = -1;
        for (const c of candidates) {
          const score = c.slug === postSlug ? 2 : similarity(c.slug, postSlug);
          if (score > bestScore) {
            bestScore = score;
            best = c;
          }
        }
        if (best && bestScore >= 0.45 && best.slug !== postSlug) {
          // Use the authoritative historical URL slug and keep computed slug as a 301 alias
          extraRedirects.push({
            from: `/pt/${ymdKey}/${postSlug}/`,
            to: `/pt/${ymdKey}/${best.slug}/`,
          });
          postSlug = best.slug;
        }
      }

      // Ensure uniqueness if collision occurs
      const urlKey = `${code}/${ymdKey}/${postSlug}`;
      if (usedUrls.has(urlKey)) {
        const fallbackSlug = hugoUrlize(file.replace(/\.md$/, ''));
        postSlug = fallbackSlug;
      }
      usedUrls.add(`${code}/${ymdKey}/${postSlug}`);
      validPostUrls.add(`/${code}/${ymdKey}/${postSlug}/`);

      const tags = Array.isArray(parsed.fm.tags)
        ? parsed.fm.tags.map((t) => String(t).trim()).filter(Boolean)
        : [];
      const categories = Array.isArray(parsed.fm.categories)
        ? parsed.fm.categories.map((c) => String(c).trim()).filter(Boolean)
        : [];

      for (const t of tags) validTags.get(code).add(hugoUrlize(t));
      for (const c of categories) validCategories.get(code).add(hugoUrlize(c));

      const description = parsed.fm.description ? String(parsed.fm.description).trim() : '';
      const draft = Boolean(parsed.fm.draft);
      const cleanBody = transformBody(parsed.body, gistFiles);

      const frontmatterObj = {
        title,
        description,
        date: parsed.rawDate,
        year: parsed.year,
        month: parsed.month,
        day: parsed.day,
        postSlug,
        lang: code,
        tags,
        categories,
        draft,
        sourceFile: `${dir}/post/${file}`,
      };

      const yamlHeader = yaml.dump(frontmatterObj, {
        lineWidth: 0,
        noRefs: true,
        quotingType: '"',
      });

      const outFile = path.join(OUT_POSTS, code, file);
      fs.writeFileSync(outFile, `---\n${yamlHeader}---\n\n${cleanBody.trimStart()}`, 'utf8');
      totalMigrated++;
    }
  }

  // Build clean 301 public/_redirects
  const redirectLines = [
    '# Canonical root & language entrypoints',
    '/tags/english/  /en/  301',
    '/tags/english   /en/  301',
    '/tags/portugues/ /pt/ 301',
    '/tags/portugues  /pt/ 301',
    '/about/         /pt/about/ 301',
    '/about          /pt/about/ 301',
    '/license/       /pt/about/ 301',
    '/license        /pt/about/ 301',
    '/pt/license/    /pt/about/ 301',
    '/en/license/    /en/about/ 301',
    '',
    '# Legacy Hugo redirects promoted from 302 to 301',
  ];

  const seenFrom = new Set([
    '/tags/english/',
    '/tags/english',
    '/tags/portugues/',
    '/tags/portugues',
    '/about/',
    '/about',
    '/license/',
    '/license',
    '/pt/license/',
    '/en/license/',
  ]);

  for (const r of legacyRedirects) {
    let to = r.to.endsWith('/') ? r.to : `${r.to}/`;
    if (to === '/pt/post/') {
      to = '/pt/posts/';
    } else if (to === '/pt/about/') {
      // valid
    } else if (to.startsWith('/pt/tags/') || to.startsWith('/pt/categories/')) {
      const m = to.match(/^\/pt\/(tags|categories)\/([^/]+)\/$/);
      if (m) {
        const kind = m[1];
        const slug = m[2];
        const validSet = kind === 'tags' ? validTags.get('pt') : validCategories.get('pt');
        if (!validSet.has(slug)) {
          // Redirect obsolete/typo legacy taxonomy slugs cleanly to PT posts index
          to = '/pt/posts/';
        }
      }
    } else if (/^\/pt\/\d{4}\/\d{2}\/\d{2}\/$/.test(to)) {
      // Old date archive url without post slug
      to = '/pt/posts/';
    } else if (/^\/pt\/\d{4}\/\d{2}\/\d{2}\/[^/]+\/$/.test(to)) {
      if (!validPostUrls.has(to)) {
        // Fallback safely if unmatched
        to = '/pt/posts/';
      }
    }

    if (!seenFrom.has(r.from)) {
      seenFrom.add(r.from);
      redirectLines.push(`${r.from}  ${to}  301`);
    }
  }

  for (const r of extraRedirects) {
    if (!seenFrom.has(r.from)) {
      seenFrom.add(r.from);
      redirectLines.push(`${r.from}  ${r.to}  301`);
    }
  }

  redirectLines.push('');
  redirectLines.push('# Fallback for root-level posts & pages without /pt prefix');
  redirectLines.push('/  /pt/  301');

  fs.writeFileSync(path.join(ROOT, 'public', '_redirects'), redirectLines.join('\n') + '\n', 'utf8');

  console.log(`Migrated ${totalMigrated} posts (PT: ${validTags.get('pt').size} tags, EN: ${validTags.get('en').size} tags)`);
  console.log(`Copied ${imgCount} images to public/images/`);
  console.log(`Generated public/_redirects with ${seenFrom.size} explicit 301 rules`);
}

main();
