/**
 * /download 의 순수 로직 — 기기 판별 · 캠페인 값 정리 · 스토어 주소 만들기 · GA4 이벤트 만들기.
 * next 에 의존하지 않아 `npm test`(node --test)로 바로 검증합니다.
 *
 * 보안 원칙: 이동할 주소는 항상 아래 상수(storeLinks)에서만 고릅니다. 요청 쿼리의 값은
 * 스토어 주소 끝에 붙는 "캠페인 값"으로만 쓰이고, 주소(호스트 · 경로)가 되는 일은 없습니다(오픈 리다이렉트 불가).
 */
import { storeLinks } from "./site.ts";

export type Store = "ios" | "android";
export type Os = "ios" | "android" | "other";

export const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export type CampaignKey = (typeof CAMPAIGN_KEYS)[number];
export type Campaign = Partial<Record<CampaignKey, string>>;

const MAX_LEN = 100; // App Store ct 의 한도(100자)에 맞춤
// 글자(한글 포함) · 숫자 · 공백 · _ - . + : / 만 허용. 그 밖의 문자(따옴표 · < > · 줄바꿈 · % · & · = 등)는 값 전체를 버립니다.
const SAFE_VALUE = /^[\p{L}\p{N} _\-.+:/]+$/u;

/** 캠페인 값 하나를 정리. 비었거나 이상하면 undefined(버림). */
export function sanitizeParam(raw: string | null | undefined): string | undefined {
  if (!raw) return undefined;
  const v = raw.trim().slice(0, MAX_LEN).trim();
  if (!v || !SAFE_VALUE.test(v)) return undefined;
  return v;
}

export function parseCampaign(params: URLSearchParams): Campaign {
  const out: Campaign = {};
  for (const k of CAMPAIGN_KEYS) {
    const v = sanitizeParam(params.get(k));
    if (v) out[k] = v;
  }
  return out;
}

export function detectOs(ua: string): Os {
  if (/iPhone|iPod|iPad/i.test(ua)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "other"; // 데스크톱 · iPadOS 데스크톱 모드(Macintosh 로 위장) · 알 수 없는 기기
}

export type RequestKind = "human" | "bot" | "prefetch";

const BOT_RE = new RegExp(
  [
    "bot", "crawler", "spider", "slurp", "preview", "facebookexternalhit", "facebot", "meta-external",
    "whatsapp", "telegram", "slack", "discord", "skype", "linkedin", "pinterest", "kakaotalk-scrap",
    "yeti", "bingpreview", "google-read-aloud", "headlesschrome", "lighthouse", "curl/", "wget/",
    "python-requests", "go-http-client", "okhttp/\\d", "axios", "node-fetch", "java/", "httpclient",
  ].join("|"),
  "i",
);

/** 봇 · 링크 미리보기 · 미리 불러오기(prefetch) 요청인지. 사람 클릭이 아니면 기록하지 않습니다. */
export function classifyRequest(method: string, headers: Pick<Headers, "get">): RequestKind {
  const ua = headers.get("user-agent") ?? "";
  const purpose = `${headers.get("purpose") ?? ""} ${headers.get("sec-purpose") ?? ""} ${headers.get("x-moz") ?? ""} ${headers.get("x-purpose") ?? ""}`;
  if (/prefetch|prerender|preview/i.test(purpose)) return "prefetch";
  if (method === "HEAD") return "bot";
  if (!ua || BOT_RE.test(ua)) return "bot";
  return "human";
}

/** 인스타그램 · 페이스북 앱 안 브라우저인지(분석 구분용). */
export function inAppBrowser(ua: string): "instagram" | "facebook" | null {
  if (/Instagram/i.test(ua)) return "instagram";
  if (/FBAN|FBAV|FB_IAB|FBIOS/i.test(ua)) return "facebook";
  return null;
}

/** 방문자가 보낸 Do Not Track / Global Privacy Control 신호. 켜져 있으면 측정하지 않습니다. */
export function optedOut(headers: Pick<Headers, "get">): boolean {
  return headers.get("sec-gpc") === "1" || headers.get("dnt") === "1";
}

export interface StoreEnv {
  appleProviderToken?: string; // App Store Connect 캠페인 링크의 pt
}

/** 캠페인 이름 → App Store 의 ct. 없으면 utm_source/medium 으로 대신 짓지 않고 비웁니다. */
function appleCampaignToken(c: Campaign): string | undefined {
  return c.utm_campaign;
}

/**
 * 스토어 주소 + 캠페인 보존.
 *  - App Store: 캠페인 링크(pt · ct). pt(제공자 토큰)가 설정돼 있고 캠페인 이름이 있을 때만 붙입니다. App Store Connect 의 「앱 분석」 → 캠페인에 잡힙니다.
 *  - Google Play: referrer=utm_… 를 URL 인코딩해 붙입니다. Play Console 획득 보고서와 앱의 Install Referrer(Firebase 포함)가 읽습니다.
 */
export function buildStoreUrl(store: Store, c: Campaign, env: StoreEnv = {}): string {
  if (store === "ios") {
    const u = new URL(storeLinks.ios);
    const ct = appleCampaignToken(c);
    if (env.appleProviderToken && ct) {
      u.searchParams.set("pt", env.appleProviderToken);
      u.searchParams.set("ct", ct);
      u.searchParams.set("mt", "8");
    }
    return u.toString();
  }
  const u = new URL(storeLinks.android);
  const pairs = CAMPAIGN_KEYS.filter((k) => c[k]).map((k) => `${k}=${encodeURIComponent(c[k]!)}`);
  if (pairs.length) u.searchParams.set("referrer", pairs.join("&"));
  return u.toString();
}

export interface DownloadEvent {
  os: Os;
  store: Store;
  detection: "ua" | "selected";
  iab: "instagram" | "facebook" | null;
  campaign: Campaign;
  timestampMs: number;
}

const evName = (s: string) => s; // 이벤트 이름은 고정값
export const GA4_EVENT = evName("download_redirect");

/**
 * GA4 Measurement Protocol 본문.
 *  - client_id 는 요청마다 새로 만든 무작위 값입니다. 쿠키 · IP · UA 를 쓰지 않으므로 같은 사람이 여러 번 눌러도 따로 셉니다
 *    → GA4 의 「사용자」 수가 아니라 「이벤트 수」로만 보세요(고유 사용자 아님).
 *  - 파라미터 이름에 dl_ 를 붙여, GA4 의 기본 유입(source/medium/campaign) 보고서를 건드리지 않게 했습니다.
 *  - consent 는 광고 개인 최적화 · 사용자 데이터 광고 전송을 모두 거부로 보냅니다.
 */
export function buildGa4Payload(e: DownloadEvent, clientId: string) {
  const params: Record<string, string | number> = {
    engagement_time_msec: 1,
    dl_os: e.os,
    dl_store: e.store === "ios" ? "app_store" : "google_play",
    dl_detection: e.detection,
    dl_iab: e.iab ?? "none",
    dl_source: e.campaign.utm_source ?? "(not set)",
    dl_medium: e.campaign.utm_medium ?? "(not set)",
    dl_campaign: e.campaign.utm_campaign ?? "(not set)",
    dl_content: e.campaign.utm_content ?? "(not set)",
  };
  if (e.campaign.utm_term) params.dl_term = e.campaign.utm_term;
  return {
    client_id: clientId,
    timestamp_micros: e.timestampMs * 1000,
    non_personalized_ads: true,
    consent: { ad_user_data: "DENIED", ad_personalization: "DENIED" },
    events: [{ name: GA4_EVENT, params }],
  };
}

/** 로그 한 줄(개인정보 없음). Vercel 런타임 로그에서 검색할 수 있게 JSON 으로 남깁니다. */
export function logLine(e: DownloadEvent) {
  return {
    evt: GA4_EVENT,
    ts: new Date(e.timestampMs).toISOString(),
    os: e.os,
    store: e.store,
    detection: e.detection,
    iab: e.iab,
    source: e.campaign.utm_source ?? null,
    medium: e.campaign.utm_medium ?? null,
    campaign: e.campaign.utm_campaign ?? null,
    content: e.campaign.utm_content ?? null,
    term: e.campaign.utm_term ?? null,
  };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** 데스크톱 · 알 수 없는 기기 · 봇에게 보여 주는 안내 페이지. 단추는 /download?store=… 를 거쳐 가서 선택도 셉니다. */
export function fallbackHtml(c: Campaign): string {
  const q = (store: Store) => {
    const p = new URLSearchParams({ store });
    for (const k of CAMPAIGN_KEYS) if (c[k]) p.set(k, c[k]!);
    return esc(`/download?${p.toString()}`);
  };
  // iPad 가 데스크톱 모드(Macintosh UA)일 때: 터치점이 있는 Mac 은 iPad 이므로 App Store 로 보냅니다.
  const script = `if(navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent)){location.replace(${JSON.stringify(
    `/download?${new URLSearchParams({ store: "ios", ...Object.fromEntries(CAMPAIGN_KEYS.filter((k) => c[k]).map((k) => [k, c[k]!])) }).toString()}`,
  ).replace(/</g, "\\u003c")});}`;
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>DINARY 앱 받기</title><meta name="robots" content="noindex">
<meta property="og:title" content="다이너리 DINARY - 앱 받기"><meta property="og:description" content="찍는 순간 남는 나만의 맛집 기록"><meta property="og:image" content="https://dinary.app/opengraph-image.png">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F6F3EC;color:#1C1A17;font:16px/1.6 "Noto Sans KR",system-ui,sans-serif}main{text-align:center;padding:24px}h1{font-size:28px;margin:0 0 8px}p{margin:0 0 24px;color:#5b564e}a.b{display:block;margin:10px auto;max-width:280px;padding:14px 18px;border-radius:12px;background:#1C1A17;color:#fff;text-decoration:none;font-weight:700}a.b.alt{background:#B4552D}</style></head>
<body><main><h1>DINARY</h1><p>찍는 순간 남는 나만의 맛집 기록</p>
<a class="b" href="${q("ios")}">App Store 에서 받기</a><a class="b alt" href="${q("android")}">Google Play 에서 받기</a></main>
<script>${script}</script></body></html>`;
}
