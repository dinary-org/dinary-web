import { after } from "next/server";
import {
  buildGa4Payload, buildStoreUrl, classifyRequest, detectOs, fallbackHtml, inAppBrowser,
  logLine, optedOut, parseCampaign, type DownloadEvent, type Store,
} from "@/lib/download";

/**
 * /download — 기기에 맞는 스토어로 보내는 광고용 단일 주소.
 *   iPhone · iPad(모바일 UA) → App Store, Android → Google Play, 그 밖 → 안내 페이지(둘 다 단추).
 *   ?store=ios|android 를 주면 판별 대신 그 스토어로(안내 페이지 단추가 씁니다).
 * 이동은 임시(302), 캐시 금지. GA4 전송은 응답을 보낸 뒤(after)에 하고, 실패해도 이동에는 영향이 없습니다.
 * 설정은 docs/download-attribution.md 참고.
 */
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store, max-age=0", Vary: "User-Agent" };

async function sendGa4(event: DownloadEvent) {
  console.info(JSON.stringify(logLine(event))); // 개인정보 없는 한 줄 로그
  const id = process.env.GA4_MEASUREMENT_ID;
  const secret = process.env.GA4_API_SECRET;
  if (!id || !secret) return; // 설정 전에는 로그만
  try {
    const url = `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(id)}&api_secret=${encodeURIComponent(secret)}`;
    await fetch(url, {
      method: "POST",
      body: JSON.stringify(buildGa4Payload(event, crypto.randomUUID())),
      signal: AbortSignal.timeout(2000),
    });
  } catch {
    // 분석 실패는 무시 — 이미 응답은 나갔습니다.
  }
}

function handle(request: Request): Response {
  const url = new URL(request.url);
  const ua = request.headers.get("user-agent") ?? "";
  const campaign = parseCampaign(url.searchParams);
  const kind = classifyRequest(request.method, request.headers);

  const chosen = url.searchParams.get("store");
  const selected: Store | null = chosen === "ios" || chosen === "android" ? chosen : null;
  const os = detectOs(ua);
  const store: Store | null = selected ?? (os === "other" ? null : os);

  // 봇 · 미리보기: 안내 페이지(200)만 주고 기록하지 않습니다.
  if (kind !== "human" || !store) {
    return new Response(fallbackHtml(campaign), {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", ...NO_STORE, "X-Robots-Tag": "noindex" },
    });
  }

  if (!optedOut(request.headers)) {
    const event: DownloadEvent = {
      os, store, detection: selected ? "selected" : "ua", iab: inAppBrowser(ua), campaign, timestampMs: Date.now(),
    };
    after(() => sendGa4(event));
  }

  const dest = buildStoreUrl(store, campaign, { appleProviderToken: process.env.APPLE_PROVIDER_TOKEN });
  return new Response(null, { status: 302, headers: { Location: dest, ...NO_STORE } });
}

export const GET = handle;
export const HEAD = handle;
