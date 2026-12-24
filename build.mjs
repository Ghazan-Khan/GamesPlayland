/**
 * GamesPlayLand static site generator.
 * Zero dependencies. Run with: node build.mjs
 */
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE, ANALYTICS } from './src/site.config.mjs';
import { GAMES } from './src/data/games/index.mjs';
import { CATEGORIES } from './src/data/categories.mjs';
import { GUIDES } from './src/data/guides.mjs';
import { renderThumb, renderBanner, renderIcon, FAVICON_SVG } from './src/lib/art.mjs';
import { setStylesheet } from './src/layout.mjs';
import {
  homePage,
  gamePage,
  categoryPage,
  guidesIndexPage,
  guidePage,
  searchPage,
  trustPage,
  notFoundPage,
} from './src/templates.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const started = Date.now();

if (existsSync(dist)) rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const pages = [];
const pageMeta = new Map();

function write(rel, contents) {
  const file = join(dist, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, contents);
}

function writePage(route, html, lastmod = SITE.updatedDate) {
  const rel = route === '/' ? 'index.html' : `${route.replace(/^\//, '')}index.html`;
  write(rel, html);
  pages.push(route);
  pageMeta.set(route, { lastmod });
}

function png(rel, canvas) {
  write(rel, canvas.toPNG());
}

/**
 * Lightweight, safe CSS minifier (strips block comments and collapses extra whitespace).
 */
function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};:,>~])\s*/g, '$1')
    .replace(/;\}/g, '}')
    .trim();
}

/* ------------------------------------------------------------------ */
/* Stylesheet (external, minified, fingerprinted for caching)          */
/* ------------------------------------------------------------------ */

const rawCss = readFileSync(join(root, 'src', 'styles', 'main.css'), 'utf8');
const minCss = minifyCss(rawCss);
const cssHash = createHash('sha256').update(minCss).digest('hex').slice(0, 10);
const cssRel = `assets/css/main.${cssHash}.css`;
write(cssRel, minCss);
setStylesheet(`/${cssRel}`);

/* ------------------------------------------------------------------ */
/* Images (real photography + diorama art from src/assets/)            */
/* ------------------------------------------------------------------ */

const assetDir = 'assets';
mkdirSync(join(dist, assetDir, 'thumbs'), { recursive: true });
mkdirSync(join(dist, assetDir, 'og'), { recursive: true });
mkdirSync(join(dist, assetDir, 'icons'), { recursive: true });

const srcThumbsDir = join(root, 'src', 'assets', 'thumbs');
const srcOgDir = join(root, 'src', 'assets', 'og');

for (const game of GAMES) {
  const realThumb = join(srcThumbsDir, `${game.slug}.jpg`);
  const realOg = join(srcOgDir, `${game.slug}.jpg`);
  if (existsSync(realThumb)) {
    writeFileSync(join(dist, assetDir, 'thumbs', `${game.slug}.jpg`), readFileSync(realThumb));
  } else {
    png(`${assetDir}/thumbs/${game.slug}.png`, renderThumb(game));
  }
  if (existsSync(realOg)) {
    writeFileSync(join(dist, assetDir, 'og', `${game.slug}.jpg`), readFileSync(realOg));
  } else {
    png(
      `${assetDir}/og/${game.slug}.png`,
      renderBanner({
        title: game.name,
        kicker: game.kicker,
        subtitle: `${game.levelsCount} ${game.mode === 'puzzle' ? 'puzzles' : game.mode === 'sandbox' ? 'open sandbox' : 'levels'} · Free browser game`,
        theme: game.theme,
        motif: game.motif,
      }),
    );
  }
}

writeFileSync(join(dist, assetDir, 'og', 'home.jpg'), readFileSync(join(srcOgDir, 'home.jpg')));
writeFileSync(join(dist, assetDir, 'og', 'guides.jpg'), readFileSync(join(srcOgDir, 'guides.jpg')));

png(`${assetDir}/icons/icon-192.png`, renderIcon(192));
png(`${assetDir}/icons/icon-512.png`, renderIcon(512));
png(`${assetDir}/icons/apple-touch-icon.png`, renderIcon(180));
write('favicon.svg', FAVICON_SVG);

/* ------------------------------------------------------------------ */
/* Pages                                                               */
/* ------------------------------------------------------------------ */

writePage('/', homePage(), SITE.updatedDate);
for (const game of GAMES) writePage(`/${game.slug}/`, gamePage(game), game.updated || SITE.updatedDate);
for (const cat of CATEGORIES) writePage(`/${cat.slug}/`, categoryPage(cat), SITE.updatedDate);
writePage('/guides/', guidesIndexPage(), SITE.updatedDate);
for (const guide of GUIDES) writePage(`/${guide.slug}/`, guidePage(guide), guide.updated || SITE.updatedDate);
for (const slug of ['about-us', 'contact-us', 'privacy-policy', 'terms-of-use', 'disclaimer']) {
  writePage(`/${slug}/`, trustPage(slug), SITE.updatedDate);
}
writePage('/search/', searchPage(), SITE.updatedDate);
write('404.html', notFoundPage());

/* ------------------------------------------------------------------ */
/* Static assets                                                       */
/* ------------------------------------------------------------------ */

const jsFiles = ['site.js', 'game-boot.js', 'parking-engine.js', 'parking-jam.js', 'geometry.js'];
mkdirSync(join(dist, assetDir, 'js'), { recursive: true });
for (const file of jsFiles) {
  writeFileSync(join(dist, assetDir, 'js', file), readFileSync(join(root, 'src', 'js', file)));
}

write(
  'robots.txt',
  `User-agent: *\nAllow: /\nDisallow: /search/\n\nSitemap: ${SITE.url}/sitemap.xml\n`,
);

write(
  'site.webmanifest',
  JSON.stringify(
    {
      name: `${SITE.name} – Parking Games`,
      short_name: SITE.name,
      description: SITE.description,
      start_url: '/',
      display: 'standalone',
      background_color: SITE.themeColor,
      theme_color: SITE.themeColor,
      icons: [
        { src: '/assets/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/assets/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
      ],
    },
    null,
    2,
  ),
);

/* ------------------------------------------------------------------ */
/* Security, caching & error handling (.htaccess for Apache/Hostinger) */
/* ------------------------------------------------------------------ */

const analyticsConnect = [
  ANALYTICS.ga4MeasurementId ? 'https://www.google-analytics.com https://region1.google-analytics.com' : '',
  ANALYTICS.clarityProjectId ? 'https://*.clarity.ms' : '',
  ANALYTICS.adsenseClientId ? 'https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://www.google.com' : '',
].filter(Boolean).join(' ');

const analyticsScript = [
  ANALYTICS.ga4MeasurementId ? 'https://www.googletagmanager.com' : '',
  ANALYTICS.clarityProjectId ? 'https://www.clarity.ms' : '',
  ANALYTICS.adsenseClientId ? 'https://pagead2.googlesyndication.com https://adservice.google.com https://tpc.googlesyndication.com https://ep2.adtrafficquality.google' : '',
].filter(Boolean).join(' ');

const adFrameSrc = ANALYTICS.adsenseClientId
  ? 'https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com https://ep2.adtrafficquality.google'
  : '';

const csp = [
  "default-src 'self'",
  `script-src 'self'${analyticsScript ? ` ${analyticsScript}` : ''}${ANALYTICS.adsenseClientId ? " 'unsafe-inline'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self'",
  `connect-src 'self'${analyticsConnect ? ` ${analyticsConnect}` : ''}`,
  ...(adFrameSrc ? [`frame-src 'self' ${adFrameSrc}`] : []),
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

const htaccess = `# GamesPlayLand — Apache / LiteSpeed configuration
ErrorDocument 404 /404.html
Options -Indexes

# Force HTTPS when served behind standard TLS
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} !=on
  RewriteCond %{HTTP:X-Forwarded-Proto} !https
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
</IfModule>

# Security headers
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  Header always set Content-Security-Policy "${csp}"
  Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains" "expr=%{HTTPS} == 'on'"
</IfModule>

# Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json application/xml image/svg+xml text/plain
</IfModule>

# Browser caching
<IfModule mod_headers.c>
  <FilesMatch "\\.html$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
  <FilesMatch "^main\\.[a-f0-9]+\\.css$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(png|jpg|jpeg|svg|webp|avif|ico|woff2)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
  <FilesMatch "\\.js$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
</IfModule>
`;
write('.htaccess', htaccess);

/* ------------------------------------------------------------------ */
/* Sitemap                                                             */
/* ------------------------------------------------------------------ */

const priority = (route) => {
  if (route === '/') return '1.0';
  if (GAMES.some((g) => `/${g.slug}/` === route)) return '0.9';
  if (CATEGORIES.some((c) => `/${c.slug}/` === route) || route === '/guides/') return '0.8';
  if (GUIDES.some((g) => `/${g.slug}/` === route)) return '0.7';
  return '0.3';
};

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((route) => route !== '/search/')
  .map(
    (route) => `  <url>
    <loc>${SITE.url}${route === '/' ? '/' : route}</loc>
    <lastmod>${pageMeta.get(route)?.lastmod || SITE.updatedDate}</lastmod>
    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${priority(route)}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
write('sitemap.xml', sitemap);

/* ------------------------------------------------------------------ */
/* Report                                                              */
/* ------------------------------------------------------------------ */

const elapsed = ((Date.now() - started) / 1000).toFixed(2);
const ogCount = GAMES.length + 2;
console.log('');
console.log('GamesPlayLand build complete');
console.log(`  pages:    ${pages.length} + 404`);
console.log(`  css:      ${cssRel} (${(minCss.length / 1024).toFixed(1)} KB, down from ${(rawCss.length / 1024).toFixed(1)} KB)`);
console.log(`  games:    ${GAMES.length}`);
console.log(`  thumbs:   ${GAMES.length}`);
console.log(`  og images:${ogCount}`);
console.log(`  sitemap:  ${pages.length - 1} URLs`);
console.log(`  time:     ${elapsed}s`);
console.log(`  output:   ${dist}`);
