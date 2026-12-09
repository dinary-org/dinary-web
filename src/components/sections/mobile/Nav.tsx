// Claude Design 「Dinary Website - Mobile」에서 옮긴 마크업입니다. 앞으로는 이 파일을 직접 고칩니다.
import { Fragment } from "react";
import type { MobileVals } from "@/components/Landing";

export default function Nav({ v }: { v: MobileVals }) {
  return (
<>
<header style={{ position: "fixed", top: "0", left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "440px", zIndex: "50", boxSizing: "border-box", transition: "background-color .4s, border-color .4s", borderBottom: `1px solid ${v.navBorder}`, background: v.navBg, backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
  <nav aria-label="주요 메뉴" style={{ height: "56px", padding: "0 8px 0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
    <a href="#top" onClick={v.closeMenu} aria-label="DINARY 처음으로" style={{ display: "flex", alignItems: "center", gap: "9px" }}>
      <img src="/brand/icon.png" alt="" width="28" height="28" style={{ borderRadius: "7px", boxShadow: "0 0 0 1px var(--line)" }} />
      <span className="wordmark">DINARY</span>
    </a>
    <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
      <a href="#start" onClick={v.closeMenu} style={{ display: "inline-flex", alignItems: "center", height: "36px", padding: "0 15px", borderRadius: "999px", background: "var(--ink)", color: "var(--card)", fontSize: "13px", fontFamily: "var(--dinary-font-sans-md)", fontWeight: "500" }} className="hv-brick">다운로드</a>
      <button type="button" onClick={v.toggleMenu} aria-label="메뉴" aria-expanded={v.menuOpen} style={{ all: "unset", cursor: "pointer", width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {v.menuClosed && (<><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1c1a17" strokeWidth="1.7" strokeLinecap="round"><path d="M4 8h16M4 16h16"></path></svg></>)}
        {v.menuOpen && (<><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1c1a17" strokeWidth="1.7" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg></>)}
      </button>
    </div>
  </nav>
  {v.menuOpen && (<>
    <div style={{ height: "calc(100vh - 57px)", overflowY: "auto", boxSizing: "border-box", padding: "8px 20px 40px", background: "var(--page)", display: "flex", flexDirection: "column", animation: "fadeUp .35s cubic-bezier(.22,1,.36,1) both" }}>
      <ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
        {v.menuLinks.map((s, sIdx) => (<Fragment key={sIdx}>
          <li style={{ borderBottom: "1px solid var(--line-soft)" }}><a href={s.href} onClick={v.closeMenu} style={{ display: "flex", alignItems: "baseline", gap: "16px", padding: "16px 0" }}><span style={{ fontFamily: "var(--dinary-font-mono)", fontSize: "11px", color: "var(--brick)" }}>{s.n}</span><span style={{ fontFamily: "var(--site-serif)", fontSize: "22px", color: "var(--ink)" }}>{s.label}</span></a></li>
        </Fragment>))}
      </ul>
      <div style={{ marginTop: "32px" }}><div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "8px" }}>
  <a href={v.iosStoreUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "60px", padding: "0 16px", borderRadius: "16px", background: "var(--ink)", color: "var(--card)", boxSizing: "border-box" }} className="hv-brick"><span style={{ fontSize: "12px", lineHeight: "1.3", whiteSpace: "nowrap", color: "var(--on-ink-muted)" }}>App Store에서 다운로드</span><span style={{ fontSize: "16px", fontFamily: "var(--dinary-font-sans-md)", fontWeight: "500", marginTop: "3px" }}>iPhone</span></a>
  <a href={v.androidStoreUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "60px", padding: "0 16px", borderRadius: "16px", background: "var(--ink)", color: "var(--card)", boxSizing: "border-box" }} className="hv-brick"><span style={{ fontSize: "12px", lineHeight: "1.3", whiteSpace: "nowrap", color: "var(--on-ink-muted)" }}>Google Play에서 다운로드</span><span style={{ fontSize: "16px", fontFamily: "var(--dinary-font-sans-md)", fontWeight: "500", marginTop: "3px" }}>Android</span></a>
</div></div>
      <div style={{ marginTop: "14px", fontSize: "12.5px", color: "var(--faint)" }}>iOS · Android 정식 출시</div>
    </div>
  </>)}
</header>
</>
  );
}
