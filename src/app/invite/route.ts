import { inviteHtml, parseInvite, type Invite, type InviteLookup } from "@/lib/invite";

/**
 * /invite — 친구 초대 링크(?c=<초대 코드> · 예전 ?id=<사용자 id>).
 * 카카오톡 미리보기는 자바스크립트를 돌리지 않으므로, 초대한 사람 이름을 서버에서 넣어 그립니다.
 * 이름은 Supabase 의 invite_preview(로그인 전에도 닉네임만 주는 함수)로 받고, 못 받으면 이름 없이 그립니다.
 */
export const dynamic = "force-dynamic";

// 공개해도 되는 값(publishable 키) — 앱에도 그대로 들어 있습니다. 비밀 키(sb_secret_…)는 절대 넣지 마세요.
const SUPABASE_URL = process.env.SUPABASE_URL ?? "https://irnhybwyxxujiowvgyis.supabase.co";
const SUPABASE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY ?? "sb_publishable_Hbz_ynd7v0RiKXPzlod0iw_bNidg3WO";

async function lookup(invite: Invite | null): Promise<InviteLookup> {
  if (invite?.kind !== "code") return { state: "unknown" };
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/invite_preview`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY },
      body: JSON.stringify({ p_code: invite.code }),
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return { state: "unknown" };
    const data = (await res.json()) as { nickname?: unknown } | null;
    if (data === null) return { state: "expired" };
    return typeof data.nickname === "string" && data.nickname ? { state: "ok", nickname: data.nickname } : { state: "unknown" };
  } catch {
    return { state: "unknown" };
  }
}

export async function GET(request: Request): Promise<Response> {
  const invite = parseInvite(new URL(request.url).searchParams);
  return new Response(inviteHtml(invite, await lookup(invite)), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
  });
}
