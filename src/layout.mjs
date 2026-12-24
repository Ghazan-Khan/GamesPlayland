import { SITE, ANALYTICS, NAV, FOOTER_LINKS } from './site.config.mjs';

let stylesheetHref = '/assets/css/main.css';

export function setStylesheet(href) {
  stylesheetHref = href;
}

export const esc = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const slugify = (value = '') =>
  String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const abs = (path = '/') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;

export const ICONS = {
  search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>',
  arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  chevron: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  levels: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 2"/></svg>',
  users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.8M17.5 14.2A5 5 0 0 1 21 19"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  bolt: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  gamepad: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8h10a5 5 0 0 1 4.6 7l-.9 2a2.6 2.6 0 0 1-4.3 1L14.5 16h-5L7.6 18a2.6 2.6 0 0 1-4.3-1l-.9-2A5 5 0 0 1 7 8z"/><path d="M8 11v4M6 13h4M16 12h.01M18 14h.01"/></svg>',
  info: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 11v5M12 8h.01"/></svg>',
  expand: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>',
  restart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10a8 8 0 1 1 2.3 7"/><path d="M4 4v6h6"/></svg>',
  pause: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4h4v16H7zM13 4h4v16h-4z"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 6"/></svg>',
  left: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg>',
  right: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg>',
  device: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="13" height="10" rx="2"/><path d="M1 19h17"/><rect x="17" y="9" width="5" height="10" rx="1"/></svg>',
};

export function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><div class="container"><ol>${items
    .map((item, i) =>
      i === items.length - 1
        ? `<li><span aria-current="page">${esc(item.label)}</span></li>`
        : `<li><a href="${item.href}">${esc(item.label)}</a></li>`,
    )
    .join('')}</ol></div></nav>`;
}

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: abs(item.href),
    })),
  };
}

export function faqJsonLd(faq = []) {
  if (!faq.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

function head({
  title,
  description,
  canonical,
  ogImage,
  ogType = 'website',
  noindex = false,
  preloadImage,
  jsonLd = [],
}) {
  const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
  const og = ogImage ? abs(ogImage) : abs('/assets/og/home.jpg');
  const ld = jsonLd.filter(Boolean).map(
    (item) => `<script type="application/ld+json">${JSON.stringify(item).replace(/</g, '\\u003c')}</script>`,
  );
  const gscMeta = ANALYTICS.gscVerification
    ? `\n<meta name="google-site-verification" content="${esc(ANALYTICS.gscVerification)}">`
    : '';
  const bingMeta = ANALYTICS.bingVerification
    ? `\n<meta name="msvalidate.01" content="${esc(ANALYTICS.bingVerification)}">`
    : '';
  const adsenseScript = ANALYTICS.adsenseClientId
    ? `\n<meta name="google-adsense-account" content="${esc(ANALYTICS.adsenseClientId)}">\n<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(ANALYTICS.adsenseClientId)}"\n     crossorigin="anonymous"></script>`
    : '';
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${abs(canonical)}">
<meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}">${gscMeta}${bingMeta}${adsenseScript}
<meta name="theme-color" content="${SITE.themeColor}">
<meta name="color-scheme" content="dark">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(canonical)}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${SITE.ogLocale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="stylesheet" href="${stylesheetHref}">
${preloadImage ? `<link rel="preload" as="image" href="${preloadImage}" fetchpriority="high">` : ''}
${ld.join('\n')}
</head>`;
}

function header(active) {
  const navHtml = NAV.map((item) => {
    if (item.dropdown && item.dropdown.length) {
      const isActive = active === item.href || item.dropdown.some((sub) => active === sub.href);
      return `<div class="nav-dropdown" data-dropdown>
        <button class="nav-dropdown-trigger${isActive ? ' is-current' : ''}" type="button" aria-expanded="false" aria-haspopup="true">
          ${esc(item.label)} ${ICONS.chevron}
        </button>
        <div class="nav-dropdown-menu" role="menu" hidden>
          ${item.dropdown
            .map(
              (sub) =>
                `<a href="${sub.href}" role="menuitem"${active === sub.href ? ' aria-current="page"' : ''}><b>${esc(sub.label)}</b><span>${esc(sub.desc)}</span></a>`,
            )
            .join('')}
        </div>
      </div>`;
    }
    return `<a href="${item.href}"${active === item.href ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`;
  }).join('');

  return `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/">
      <span class="brand-mark" aria-hidden="true">P</span>
      <span class="brand-name"><b>GAMESPLAYLAND</b><span>Online parking games</span></span>
      <span class="visually-hidden"> Home</span>
    </a>
    <nav class="site-nav" id="site-nav" aria-label="Primary">
      ${navHtml}
    </nav>
    <div class="header-tools">
      <form class="header-search" action="/search/" method="get" role="search">
        <label class="visually-hidden" for="site-search">Search games and guides</label>
        ${ICONS.search}
        <input id="site-search" type="search" name="q" placeholder="Search games" autocomplete="off">
      </form>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">
        <span aria-hidden="true"></span>
      </button>
    </div>
  </div>
</header>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <a class="brand" href="/">
          <span class="brand-mark" aria-hidden="true">P</span>
          <span class="brand-name"><b>GAMESPLAYLAND</b><span>Online parking games</span></span>
          <span class="visually-hidden"> Home</span>
        </a>
        <p>GamesPlayLand is a destination for free online parking games — car parking, truck parking, bus driving, and parking puzzle games right in your browser.</p>
        <p class="footer-note">Our games are original in-house implementations and are not affiliated with, endorsed by, or connected to any other game, developer, or publisher with a similar name.</p>
      </div>
      ${FOOTER_LINKS.map(
        (group) => `<div class="footer-col">
        <h2>${esc(group.title)}</h2>
        <ul>${group.links.map((link) => `<li><a href="${link.href}">${esc(link.label)}</a></li>`).join('')}</ul>
      </div>`,
      ).join('')}
    </div>
    <div class="footer-bottom">
      <p>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</p>
      <p>Built for desktop and mobile browsers — no downloads required.</p>
    </div>
  </div>
</footer>`;
}

export function layout({
  title,
  description,
  canonical,
  bodyClass = '',
  active = '',
  ogImage,
  ogType,
  noindex = false,
  preloadImage,
  jsonLd = [],
  children,
}) {
  return `<!doctype html>
<html lang="${SITE.locale}">
${head({ title, description, canonical, ogImage, ogType, noindex, preloadImage, jsonLd })}
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${header(active)}
<main id="main">
${children}
</main>
${footer()}
<script src="/assets/js/site.js" defer></script>
</body>
</html>`;
}

export function gameCard(game, { badgeLime = false } = {}) {
  const label = `Play ${game.name}${game.badge ? ` — ${game.badge}` : ''}`;
  const countLabel =
    game.mode === 'puzzle'
      ? `${game.levelsCount} puzzles`
      : game.mode === 'sandbox'
        ? 'Open sandbox'
        : `${game.levelsCount} levels`;
  return `<article class="game-card">
  <a class="game-art" href="/${game.slug}/" aria-label="${esc(label)}">
    <img src="/assets/thumbs/${game.slug}.jpg" alt="" width="640" height="400" loading="lazy" decoding="async">
    ${game.badge ? `<span class="card-badge${badgeLime ? ' card-badge--lime' : ''}">${esc(game.badge)}</span>` : ''}
    <span class="play-orb" aria-hidden="true">${ICONS.play}</span>
  </a>
  <div class="game-card-body">
    <div class="card-cat-row">
      <span class="card-cat">${esc(game.categoryLabel)}</span>
      <span class="card-devices">${ICONS.device} Desktop &amp; mobile</span>
    </div>
    <h3><a href="/${game.slug}/">${esc(game.name)}</a></h3>
    <p>${esc(game.cardBlurb)}</p>
    <div class="card-meta">
      <span>${ICONS.levels}${countLabel}</span>
      <a class="card-play" href="/${game.slug}/">Play ${ICONS.arrow}</a>
    </div>
  </div>
</article>`;
}
