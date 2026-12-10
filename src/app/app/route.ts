import { storeLinks } from "@/lib/site";

/**
 * /app — 기기에 맞는 스토어로 넘겨 주는 주소. 사이트의 「앱 받기」 단추와 데스크톱 QR 이 여기를 가리킵니다.
 * iPhone · iPad 는 App Store, 그 밖(안드로이드 · 데스크톱)은 Google Play 로 갑니다.
 */
export function GET(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && /Mobile/i.test(ua));
  return Response.redirect(ios ? storeLinks.ios : storeLinks.android, 302);
}
