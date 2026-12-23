# Analytics & Performance Tracking Setup

GamesPlayLand ships with **zero active third-party trackers** so the privacy policy remains completely accurate out of the box. When you are ready to measure real traffic and gameplay engagement, follow the steps below.

## 1. Configuration placeholders

All IDs live in [`src/site.config.mjs`](../src/site.config.mjs) inside `ANALYTICS`:

```js
export const ANALYTICS = {
  ga4MeasurementId: '', // e.g. 'G-XXXXXXXXXX'
  clarityProjectId: '', // e.g. 'abcdefghij'
  gscVerification: '',  // Google Search Console meta content token
};
```

Do **not** commit placeholder/invented IDs. Leave fields blank until you obtain real IDs from your own accounts.

## 2. Google Search Console (priority #1)

1. Verify `https://gamesplayland.com` via DNS TXT record (recommended) or by placing your verification token in `ANALYTICS.gscVerification` and rebuilding.
2. Submit `https://gamesplayland.com/sitemap.xml`.
3. Track US-filtered metrics weekly:
   - Impressions, clicks, CTR, and average position (Country: **United States**)
   - Top organic landing pages
   - Coverage/indexing errors (watch for any legacy PolyTrack 404s so you can review them against server logs — **never** 301 unrelated PolyTrack URLs to `/`)

## 3. Gameplay events (already instrumented)

The site dispatches privacy-safe custom events via `window.gplTrack(eventName, detail)` (and `document` CustomEvent `gpl:event`):

| Event | Trigger | Payload |
| --- | --- | --- |
| `game_start` | User clicks Play and engine boots | `{ game_slug, engine }` |
| `game_fullscreen` | User enters or exits fullscreen | `{ game_slug, state: 'enter' \| 'exit' }` |
| `game_restart` | User restarts a level or puzzle | `{ game_slug, level }` |
| `game_complete` | User finishes a level or solves a puzzle | `{ game_slug, level, stars, time_s / moves, damage? }` |
| `related_game_click` | User clicks a related game card | `{ target_game }` |

If `window.gtag` is defined (from GA4), `window.gplTrack` forwards events automatically.

> **Before enabling GA4 or Clarity:**
> 1. Load the script via a dedicated external JS file (so the strict `Content-Security-Policy` in `dist/.htaccess` stays free of `'unsafe-inline'`).
> 2. Update `/privacy-policy/` (and its updated date) **before** deploying so it accurately discloses GA4/Clarity data collection.
> 3. Add cookie/consent handling if required for your target jurisdictions.

## 4. PageSpeed Insights & Core Web Vitals

Run mobile and desktop checks after deploying to `https://gamesplayland.com`:

- LCP target: **≤ 2.5 s**
- INP target: **≤ 200 ms**
- CLS target: **≤ 0.1**
- Lighthouse targets: **90+ mobile**, **95+ desktop**

Record real field numbers from Search Console CrUX once traffic is sufficient.
