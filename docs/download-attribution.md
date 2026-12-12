# /download — smart store link + ad attribution

`https://dinary.app/download` sends iPhone/iPad → App Store, Android → Google Play, everything else → a fallback page with both buttons.
Code: `src/app/download/route.ts`, `src/lib/download.ts`, tests: `npm test`. (`/app` is the older untracked link used by the site's own buttons; unchanged.)

## What it does / does not do
- 302 + `Cache-Control: private, no-store`, `Vary: User-Agent`. Destination is chosen only from `storeLinks` (`src/lib/site.ts`); query values are sanitized (letters/digits/space/`_-.+:/`, ≤100 chars, else dropped) and only ever become campaign *values*, never a URL → no open redirect.
- Bots, link previews (facebookexternalhit, meta-external*, WhatsApp…), `HEAD`, `Purpose/Sec-Purpose: prefetch`: get the fallback page (200), **not recorded**. `Sec-GPC: 1` / `DNT: 1`: redirected, **not recorded**.
- iPad in desktop mode (UA says Macintosh) can't be seen server-side; the fallback page's tiny script detects touch + Macintosh and re-enters `/download?store=ios`.
- `?store=ios|android` forces a store (used by the fallback buttons, so desktop choices are counted too).
- **It counts redirect requests, not installs and not unique people.**

## Environment variables (Vercel → Project → Settings → Environment Variables; never in git)
| Name | Value |
|---|---|
| `GA4_MEASUREMENT_ID` | `G-0VZ8V5KKRM` (web stream) |
| `GA4_API_SECRET` | GA4 Admin → Data streams → web stream → Measurement Protocol API secrets → Create |
| `APPLE_PROVIDER_TOKEN` | optional; the `pt` value from an App Store Connect campaign link (App Analytics → Campaigns → create link; it's the number after `pt=`) |
Unset GA4 vars ⇒ only a JSON log line is written. Unset Apple token ⇒ iOS gets the plain store URL.

## Preserved campaign data
- **Google Play**: `…&referrer=utm_source%3D…%26utm_medium%3D…` (all five utm params). Play Console → Acquisition reports can show it, and the app can read it with the Play Install Referrer API.
- **App Store**: `?pt=<token>&ct=<utm_campaign>&mt=8`. Only `ct` (≤100 chars) survives, so put the campaign name in `utm_campaign`. App Store Connect → App Analytics → Campaigns shows impressions/downloads, but only for users who opted in to share analytics (a subset).

## GA4 event `download_redirect`
Sent server-side with the Measurement Protocol after the response is sent (`after()`), 2 s timeout, errors swallowed. Params: `dl_os`, `dl_store` (app_store|google_play), `dl_detection` (ua|selected), `dl_iab` (instagram|facebook|none), `dl_source`, `dl_medium`, `dl_campaign`, `dl_content` (creative id), `dl_term`. Prefixed `dl_` so GA4's own Source/Medium acquisition reports aren't touched.
Privacy: random `client_id` per request (no cookie, no IP, no UA, no fingerprint), consent `ad_user_data/ad_personalization = DENIED`. Consequence: **use Event count; GA4 "Users/Sessions" for this event are meaningless.** Geo is the Vercel server's, not the visitor's.

### GA4 setup
1. Admin → Custom definitions → Create custom dimension (scope **Event**): `dl_os`, `dl_store`, `dl_source`, `dl_medium`, `dl_campaign`, `dl_content`, `dl_iab` (parameter name = dimension's event parameter).
2. Admin → Events → mark `download_redirect` as a key event only if you want it in conversions (it's a click proxy, not an install — usually leave it off).
3. Verify: Admin → DebugView isn't available for MP unless `debug_mode`; use Realtime (event appears within ~1 min) or Explore.
4. Explore → Free form: rows `dl_campaign`, `dl_content`; columns `dl_store`; value **Event count**; filter event name = `download_redirect`.
Custom dimensions only fill for data after creation (up to 24 h to appear).

## Meta ad URL parameters
Website URL: `https://dinary.app/download`; URL parameters:
`utm_source=instagram&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
(`{{ad.id}}` is more stable than names. Keep values short/plain; they're truncated at 100 chars.)

## Comparing ad performance (Ads Manager vs GA4 vs stores)
| Metric | Where |
|---|---|
| Outbound clicks / unique outbound clicks | Meta Ads Manager (columns: Outbound clicks, Unique outbound clicks, Cost per outbound click) |
| Redirects | GA4 `download_redirect` event count by `dl_campaign`/`dl_content` |
| iOS vs Android | GA4 `dl_store`; Meta breakdown by Platform/Device |
| Installs (real) | App Store Connect App Analytics (campaign `ct`, opt-in subset) · Play Console acquisition (referrer) · GA4 Android `first_open` with campaign (needs Firebase) |
| CPC | Meta spend ÷ outbound clicks |
| Cost per install | Meta spend ÷ installs from the store consoles (not redirects) |
Expect redirects < outbound clicks (blockers, slow loads, bot filtering, GPC, users who bounce before the redirect) and > installs. A big gap between Meta unique outbound clicks and redirects suggests tracking/loading loss — investigate before trusting CPI.

## Install-level attribution (needs app-side work / accounts)
- Android: the app is already linked to Firebase (`google-services.json`); if Firebase Analytics is enabled in the Android build it records the Play referrer's utm values on `first_open`/`session_start` automatically. Otherwise add the Play Install Referrer API (`com.android.installreferrer`) and read `referrer` once at first launch. I haven't verified the current build includes Firebase Analytics.
- iOS: no referrer exists after install. Options: App Store campaign (`pt/ct`) for aggregate numbers; Custom Product Pages (`ppid`) per creative; SKAdNetwork/AdAttributionKit via Meta's SDK (Meta App Install campaign) — heavier, needs the Meta SDK in the app.
- Cheapest real-install signal for Instagram: run a Meta **App promotion** objective with the Meta SDK, or accept store-console numbers.

## Test matrix
Automated: `npm test` (OS/IAB/bot/prefetch/GPC/sanitizing/URL building/GA4 payload) and the curl matrix in the PR notes.
**Manual on real devices (not done by me):** iPhone Safari; Instagram iOS in-app browser (tap link in a story/DM and in an ad preview) — confirm App Store opens (not a web page); Android Chrome; Instagram Android in-app browser — confirm the Play app opens; iPad desktop-mode Safari; desktop Chrome. If an in-app browser stalls on the https store URL, the fallback is an `itms-apps://` / `market://` link served by the fallback page.

## Deployment checklist
1. Review/merge to `main` (Vercel deploys on push) — **not done, awaiting approval**.
2. Add env vars above in Vercel (Production), redeploy.
3. `curl -sI -A "<iphone UA>" "https://dinary.app/download?utm_source=test&utm_campaign=t1"` → 302 to App Store; Android UA → Play with `referrer=`.
4. Check GA4 Realtime for `download_redirect`; create the custom dimensions.
5. Add a sentence to the privacy policy about anonymous server-side download-click counting (no identifiers).
6. Real-device tests; then set Meta ad URL + parameters.
