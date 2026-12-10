# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Korean diners in their 20s–30s who eat out often and already photograph their food, and who save restaurants they see on Instagram Reels, YouTube Shorts and map apps. Couples and friend groups are secondary audiences reached through DINARY's couple journal and meetups. Visitors arrive on the site to find out what DINARY is before installing it, or through share links that people send them, often on KakaoTalk.

## Product Purpose

DINARY (다이너리) is a mobile app (iOS and Android) for keeping a meal diary in photos. The website introduces the app: it explains what DINARY is and what each feature does, and gets people to install it.

The site succeeds when:
- visitors understand what DINARY is and how its main features work, and
- visitors tap through to the App Store or Google Play to install it.

The site also serves pages the app needs: share-link handoff pages (`/r`, `/f`, `/invite`, `/meetup`) and legal pages (`/privacy`, `/terms`, `/location-terms`, `/delete-account`).

## Positioning

Map apps show the same stars and reviews to everyone. DINARY keeps your own meal and your memory of that place. A record starts with a photo taken on the spot, and the photo's location and time prove the visit (a 50 m store match). Each verified visit earns a stamp, and stamps unlock labels. Verified visits are what separate DINARY from a list of saved places or a review site.

## Operating Context

- Visitors usually read the site on a phone. The landing page has separate desktop and mobile markup, split at a 720 px viewport width.
- Share links are opened from messaging apps such as KakaoTalk, which only make https links tappable. The handoff pages pass a token to the app through `dinary://` deep links and never show the shared content themselves.
- Visitors know map apps such as Naver Map. The site compares DINARY with them directly in the Story section, which calls them "타사 지도 앱".
- People find the site by searching "다이너리" or "DINARY" on Naver and Google.

## Capabilities and Constraints

The website describes these app features, all of which exist in dinary-app:
- **Capture (기록하기):** take a photo, match a store within 50 m, verify the visit, then add a menu, rating, price feel and a one-line memo.
- **Map:** restaurants and cafés shown separately, building and floor lookup, and the wishlist on the same map.
- **Calendar:** category-colored entries and quarterly seasonal recap cards.
- **Wishlist:** import from Reels/Shorts, add a planned date to the calendar, and get an alert within 50 m.
- **Recommend:** "지금 뭐 먹지" (five places with reasons), browse (courses, tours, revisits), and random games.
- **Couple journal (연인 기록):** D+N counter, anniversaries, two one-line notes per meal, shared stamps and a "콕 찌르기" nudge.
- **Stamps and labels (도장과 라벨):** stamp cards, neighborhood and tour titles.
- **Social (소셜):** friend feed, friend map, and meetups with shared records, map, wishlist, plans and trips.

Technical facts:
- Next.js 16 (App Router), React 19 and TypeScript, deployed on Vercel at https://dinary.app.
- `next/image` optimization is used, so there is no static export.
- Analytics: Vercel Web Analytics plus GA4 (`G-0VZ8V5KKRM`). GA4 is deliberately left out of the share-link pages because their URLs can contain tokens.
- The site is Korean-only today. Whether to add other locales has not been decided.
- The site's colors and fonts currently mirror the app's `src/theme` tokens. Keeping them identical is current practice, not a binding rule.
- Terminology: 기록 (record), 인증 (verification), 도장 (stamp), 라벨/칭호 (label/title), 위시 (wishlist), 모임 (meetup), 연인 기록 (couple journal), 소셜 (social tab).

## Brand Commitments

- The name is **DINARY**, with the Korean name **다이너리**. Both appear together in titles and descriptions.
- The tagline is "찍는 순간 남는 나만의 맛집 기록", and the descriptor is "사진으로 쓰는 식사 일기".
- The voice is warm and plain, in polite 해요체 Korean that speaks directly to the reader ("한 줄이면 충분해요").
- The logo is the app icon, at `public/brand/icon.png`.
- When the site compares DINARY with competitors, it calls them "타사 지도 앱" and does not name them in the copy.

## Evidence on Hand

- Redrawn app screens and captures: `public/screens/`, `public/compare/` and `public/img/hero-*.jpg`.
- Food photos under the Unsplash license: `public/img/`.
- Map backgrounds: `public/map/`.
- The share card: `src/app/opengraph-image.png`, with its alt text in `opengraph-image.alt.txt`.
- Mockup data is fictional. Store names and records in `src/lib/content.ts` are invented, and the footer says so.
- **The site has none of the following, and future work must not invent them:** user reviews or testimonials, download or user counts, ratings, press coverage, awards, release dates and pricing.

## Product Principles

1. **Every claim traces to a real feature.** Copy and mockups describe only what dinary-app actually does.
2. **Explain the mechanism.** The verified-visit loop (photo → 50 m store match → stamp) is what makes DINARY different, so the site shows how it works rather than just naming it.
3. **Your memory, not the crowd's ratings.** Each section frames a feature around the visitor's own meals and memories, never around public reviews.
4. **Every feature leads to installing.** Each feature explanation should make the next step, getting the app, obvious.
5. **Honest illustration.** Redrawn mockups with fictional stores are fine as long as the site labels them clearly as examples.

## Accessibility & Inclusion

- Keep the a11y features the site already has: a skip link, landmarks, a correct heading structure, tab roles with `aria-selected`, and visible keyboard focus.
- When `prefers-reduced-motion` is set, the scrolling photo strip, the entrance animations and the auto-advancing capture steps are turned off.
