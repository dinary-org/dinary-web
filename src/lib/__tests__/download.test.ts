import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildGa4Payload, buildStoreUrl, classifyRequest, detectOs, fallbackHtml, inAppBrowser, optedOut, parseCampaign, sanitizeParam,
} from "../download.ts";

const UA = {
  iphoneSafari: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
  iphoneIg: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22A3354 Instagram 350.0.0.0 (iPhone15,2; iOS 18_0; ko_KR; ko; scale=3.00; 1170x2532; 123)",
  androidChrome: "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36",
  androidIg: "Mozilla/5.0 (Linux; Android 15; Pixel 9 Build/AP3A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/130.0.0.0 Mobile Safari/537.36 Instagram 350.0.0.0 Android",
  androidFb: "Mozilla/5.0 (Linux; Android 15; Pixel 9; wv) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/450.0.0.0;]",
  mac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15",
  windows: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36",
  fbCrawler: "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
  metaAgent: "meta-externalagent/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)",
};
const H = (o: Record<string, string>) => ({ get: (k: string) => o[k.toLowerCase()] ?? null });

test("OS detection", () => {
  assert.equal(detectOs(UA.iphoneSafari), "ios");
  assert.equal(detectOs(UA.iphoneIg), "ios");
  assert.equal(detectOs(UA.androidChrome), "android");
  assert.equal(detectOs(UA.androidIg), "android");
  assert.equal(detectOs(UA.mac), "other");
  assert.equal(detectOs(UA.windows), "other");
  assert.equal(detectOs(""), "other");
  assert.equal(detectOs("weird/1.0"), "other");
});

test("in-app browser detection", () => {
  assert.equal(inAppBrowser(UA.iphoneIg), "instagram");
  assert.equal(inAppBrowser(UA.androidIg), "instagram");
  assert.equal(inAppBrowser(UA.androidFb), "facebook");
  assert.equal(inAppBrowser(UA.iphoneSafari), null);
});

test("bots, previews, prefetch are not humans; in-app browsers are", () => {
  assert.equal(classifyRequest("GET", H({ "user-agent": UA.fbCrawler })), "bot");
  assert.equal(classifyRequest("GET", H({ "user-agent": UA.metaAgent })), "bot");
  assert.equal(classifyRequest("GET", H({ "user-agent": "curl/8.0" })), "bot");
  assert.equal(classifyRequest("GET", H({})), "bot");
  assert.equal(classifyRequest("HEAD", H({ "user-agent": UA.iphoneSafari })), "bot");
  assert.equal(classifyRequest("GET", H({ "user-agent": UA.iphoneSafari, "sec-purpose": "prefetch" })), "prefetch");
  assert.equal(classifyRequest("GET", H({ "user-agent": UA.androidChrome, purpose: "prefetch" })), "prefetch");
  assert.equal(classifyRequest("GET", H({ "user-agent": UA.iphoneIg })), "human");
  assert.equal(classifyRequest("GET", H({ "user-agent": UA.androidIg })), "human");
  assert.equal(classifyRequest("GET", H({ "user-agent": UA.androidFb })), "human");
});

test("DNT / GPC opt-out", () => {
  assert.ok(optedOut(H({ "sec-gpc": "1" })));
  assert.ok(optedOut(H({ dnt: "1" })));
  assert.ok(!optedOut(H({})));
});

test("campaign sanitizing: keeps normal values, drops malicious ones", () => {
  assert.equal(sanitizeParam("instagram"), "instagram");
  assert.equal(sanitizeParam("봄_캠페인-01"), "봄_캠페인-01");
  assert.equal(sanitizeParam("a".repeat(300))?.length, 100);
  for (const bad of ['"><script>alert(1)</script>', "a&b=c", "x\r\nSet-Cookie: a=b", "//evil.com", "https://evil.com", "a%0d%0ab", "a=b", "", "   ", "\u0000"]) {
    if (bad === "//evil.com" || bad === "https://evil.com") {
      // 슬래시/콜론은 허용 문자라 값으로는 남지만 주소가 되지 않음 — 아래 buildStoreUrl 테스트에서 확인
      continue;
    }
    assert.equal(sanitizeParam(bad), undefined, JSON.stringify(bad));
  }
  const c = parseCampaign(new URLSearchParams("utm_source=instagram&utm_medium=paid_social&utm_campaign=c1&utm_content=ad7&utm_term=x&fbclid=zzz&next=https://evil.com"));
  assert.deepEqual(c, { utm_source: "instagram", utm_medium: "paid_social", utm_campaign: "c1", utm_content: "ad7", utm_term: "x" });
});

test("store URL: fixed host, campaign carried, no open redirect", () => {
  const c = parseCampaign(new URLSearchParams("utm_source=instagram&utm_medium=paid_social&utm_campaign=spring 1&utm_content=https://evil.com//x"));
  const a = new URL(buildStoreUrl("android", c));
  assert.equal(a.origin, "https://play.google.com");
  assert.equal(a.pathname, "/store/apps/details");
  assert.equal(a.searchParams.get("id"), "app.dinary");
  assert.equal(a.searchParams.get("referrer"), "utm_source=instagram&utm_medium=paid_social&utm_campaign=spring%201&utm_content=https%3A%2F%2Fevil.com%2F%2Fx");
  const i0 = new URL(buildStoreUrl("ios", c));
  assert.equal(i0.origin + i0.pathname, "https://apps.apple.com/kr/app/id6823849229");
  assert.equal(i0.search, ""); // pt 없으면 캠페인 링크를 만들지 않음
  const i1 = new URL(buildStoreUrl("ios", c, { appleProviderToken: "123456" }));
  assert.equal(i1.origin, "https://apps.apple.com");
  assert.equal(i1.searchParams.get("pt"), "123456");
  assert.equal(i1.searchParams.get("ct"), "spring 1");
  assert.equal(buildStoreUrl("android", {}), "https://play.google.com/store/apps/details?id=app.dinary");
});

test("GA4 payload: event name, dimensions, consent denied, no identifiers", () => {
  const p = buildGa4Payload({ os: "ios", store: "ios", detection: "ua", iab: "instagram", campaign: { utm_source: "instagram", utm_campaign: "c1" }, timestampMs: 1_700_000_000_000 }, "cid-1");
  assert.equal(p.events[0].name, "download_redirect");
  assert.equal(p.events[0].params.dl_store, "app_store");
  assert.equal(p.events[0].params.dl_medium, "(not set)");
  assert.equal(p.events[0].params.dl_iab, "instagram");
  assert.equal(p.consent.ad_personalization, "DENIED");
  assert.equal(p.timestamp_micros, 1_700_000_000_000_000);
  assert.ok(!JSON.stringify(p).match(/user_id|ip_override|user_agent/));
});

test("fallback page escapes campaign values and offers both stores", () => {
  const html = fallbackHtml({ utm_source: "a b", utm_campaign: "x" });
  assert.match(html, /\/download\?store=ios&amp;utm_source=a\+b&amp;utm_campaign=x/);
  assert.match(html, /store=android/);
  assert.ok(!html.includes("<script>alert"));
});
