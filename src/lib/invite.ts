/**
 * 친구 초대 페이지(/invite)의 순수 함수들 — 주소 읽기 · 앱/스토어 주소 만들기 · HTML.
 * 앱 쪽 짝: dinary-app 의 src/lib/inviteRules.ts · app/+native-intent.tsx (초대 코드 모양과 referrer 이름이 같아야 합니다).
 */
import { storeLinks } from "./site.ts";

/** code: 새 링크 ?c=(7일짜리 초대 코드, 바로 친구) · user: 예전 링크 ?id=(친구 신청까지만) */
export type Invite = { kind: "code"; code: string } | { kind: "user"; id: string };
/** ok: 이름을 받음 · expired: 없거나 지난 코드 · unknown: 확인하지 못함(또는 예전 링크) */
export type InviteLookup = { state: "ok"; nickname: string } | { state: "expired" } | { state: "unknown" };

export function parseInvite(params: URLSearchParams): Invite | null {
  const code = (params.get("c") ?? "").trim().toUpperCase();
  if (/^[A-HJ-NP-Z2-9]{10}$/.test(code)) return { kind: "code", code };
  const id = params.get("id") ?? "";
  if (/^[0-9a-f-]{36}$/i.test(id)) return { kind: "user", id };
  return null;
}

/** 안드로이드는 스토어 주소의 referrer 로 초대 코드를 설치한 앱까지 이어 줍니다(앱의 parseReferrer 가 읽음). */
export function inviteLinks(invite: Invite) {
  // 예전 링크는 이미 설치된 옛 앱도 여는 community/people 주소를 그대로 씁니다.
  const path = invite.kind === "code" ? `friends/people?code=${invite.code}` : `community/people?invite=${encodeURIComponent(invite.id)}`;
  const play = invite.kind === "code"
    ? `${storeLinks.android}&referrer=${encodeURIComponent(`invite_code=${invite.code}`)}`
    : storeLinks.android;
  return {
    ios: `dinary://${path}`,
    android: `intent://${path}#Intent;scheme=dinary;package=app.dinary;S.browser_fallback_url=${encodeURIComponent(play)};end`,
    appStore: storeLinks.ios,
    play,
  };
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
/** <script> 안에 넣는 JSON — </script> 로 끊기지 않게 */
const scriptJson = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");

export function inviteHtml(invite: Invite | null, lookup: InviteLookup): string {
  const name = lookup.state === "ok" ? escapeHtml(lookup.nickname) : null;
  const expired = lookup.state === "expired";
  const ogTitle = name ? `${name} 님이 맛집 친구로 초대했어요` : "맛집 친구로 초대했어요";
  const heading = !invite ? "초대 링크가 올바르지 않아요" : expired ? "초대 링크의 기간이 지났어요" : name ? `${name} 님의 초대를 받았어요` : "맛집 친구로 초대했어요";
  const gift = invite?.kind === "code" && !expired;
  const note = !invite
    ? "친구에게 초대 링크를 다시 보내 달라고 해 주세요."
    : expired
      ? "초대 링크는 7일 동안 쓸 수 있어요. 친구에게 새 링크를 받거나, 앱에서 친구 닉네임으로 찾아 주세요."
      : "앱이 있으면 앱이 열리고, 없으면 스토어로 이동해요. 설치한 뒤 이 링크를 한 번 더 눌러 주세요.";
  // 올바르지 않거나 지난 링크는 앱으로 넘기지 않고 설치 단추만 둡니다.
  const links = invite && !expired ? inviteLinks(invite) : null;

  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<title>DINARY 맛집 친구 초대</title>
<meta property="og:title" content="${ogTitle}">
<meta property="og:description" content="${gift ? "가입하면 일본 가게 5곳 더 담기 선물" : "눌러서 DINARY 앱에서 친구를 맺어 보세요."}">
<meta property="og:type" content="website">
<link rel="stylesheet" href="/legal.css">
<!-- Vercel Web Analytics — 초대 코드가 통계에 남지 않게 주소의 ? 뒤를 뗍니다. -->
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
window.va("beforeSend", function (e) { return Object.assign({}, e, { url: e.url.split("?")[0] }); });</script>
<script defer src="/_vercel/insights/script.js"></script>
<style>
  .gift { margin-top: 22px; padding: 16px 18px; border-radius: 18px; border: 1px solid #e2ddd2; background: #fbfaf6; }
  .gift h2 { margin: 0 0 10px; font-size: 12px; color: var(--faint); font-weight: 400; }
  .gift p { margin: 6px 0; font-size: 15px; }
  .gift b { color: var(--brick); }
  .open { display: inline-block; margin-top: 26px; padding: 13px 24px; border-radius: 999px; background: var(--brick); color: #fbfaf6; font-size: 15px; text-decoration: none; }
  .note { margin-top: 18px; color: var(--faint); font-size: 12px; }
</style>
</head>
<body>
<main><div class="wrap">
  <div class="kicker">DINARY</div>
  <h1>${heading}</h1>
  <div class="body">
${gift ? `    <div class="gift">
      <h2>초대받은 분께 드리는 선물</h2>
      <p><b>✓</b> 일본 가게 5곳 더 담기</p>
      <p><b>✓</b> 이용권까지 초대 1명 채우고 시작</p>
    </div>
` : ""}    <a id="open" class="open" href="/download">${links ? "앱에서 열기" : "DINARY 설치하기"}</a>
    <p class="note">${note}</p>
  </div>
</div></main>
${links ? `<script>
(function () {
  var links = ${scriptJson(links)};
  var isAndroid = /android/i.test(navigator.userAgent);
  // iPadOS 는 Mac 으로 보이므로 터치 여부로 구분합니다.
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (!isAndroid && !isIOS) return; // 컴퓨터: 설치 안내(/download)로
  var store = isAndroid ? links.play : links.appStore;
  var a = document.getElementById("open");
  a.href = isAndroid ? links.android : links.ios;
  // 앱이 열리면 이 페이지가 가려집니다. 2.5초 뒤에도 그대로 보이면 앱이 없다고 보고 스토어로 보냅니다.
  // 저절로 열지는 않습니다 — 앱이 없는 아이폰에서 「주소가 올바르지 않음」 창이 먼저 뜨지 않게.
  var timer;
  function cancel() { clearTimeout(timer); }
  a.addEventListener("click", function () {
    cancel();
    timer = setTimeout(function () { if (!document.hidden) location.href = store; }, 2500);
  });
  document.addEventListener("visibilitychange", function () { if (document.hidden) cancel(); });
  window.addEventListener("pagehide", cancel);
})();
</script>
` : ""}</body>
</html>
`;
}
