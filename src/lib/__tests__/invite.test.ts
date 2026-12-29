import { test } from "node:test";
import assert from "node:assert/strict";
import { inviteHtml, inviteLinks, parseInvite } from "../invite.ts";

const ID = "11111111-1111-4111-8111-111111111111";
const parse = (q: string) => parseInvite(new URLSearchParams(q));

test("새 코드 · 예전 id · 잘못된 주소", () => {
  assert.deepEqual(parse("c=abcdefgh23"), { kind: "code", code: "ABCDEFGH23" });
  assert.deepEqual(parse(`id=${ID}`), { kind: "user", id: ID });
  for (const q of ["", "c=ABC", "c=ABCDEFGHI0", "id=<script>"]) assert.equal(parse(q), null, q);
});

test("앱 · 스토어 주소", () => {
  const c = inviteLinks({ kind: "code", code: "ABCDEFGH23" });
  assert.equal(c.ios, "dinary://friends/people?code=ABCDEFGH23");
  assert.equal(new URL(c.play).searchParams.get("referrer"), "invite_code=ABCDEFGH23");
  assert.ok(c.android.includes(encodeURIComponent(c.play)));
  const u = inviteLinks({ kind: "user", id: ID });
  assert.equal(u.ios, `dinary://community/people?invite=${ID}`);
  assert.ok(!u.play.includes("referrer"));
});

test("닉네임은 HTML 로 해석되지 않음", () => {
  const html = inviteHtml({ kind: "code", code: "ABCDEFGH23" }, { state: "ok", nickname: `<img src=x onerror="a">` });
  assert.ok(!html.includes("<img"));
  assert.ok(html.includes("&lt;img src=x onerror=&quot;a&quot;&gt; 님이 맛집 친구로 초대했어요"));
});

test("지난 · 잘못된 링크는 앱으로 넘기지 않고, 이름을 못 받으면 기본 제목", () => {
  const code = { kind: "code", code: "ABCDEFGH23" } as const;
  assert.ok(!inviteHtml(code, { state: "expired" }).includes("dinary://"));
  assert.ok(!inviteHtml(null, { state: "unknown" }).includes("dinary://"));
  const plain = inviteHtml(code, { state: "unknown" });
  assert.ok(plain.includes("<h1>맛집 친구로 초대했어요</h1>") && plain.includes("dinary://friends/people?code=ABCDEFGH23"));
});
