// Claude Design 「DINARY Website」에서 옮긴 마크업입니다. 앞으로는 이 파일을 직접 고칩니다.
import type { DesktopVals } from "@/components/Landing";

export default function Closing({ v }: { v: DesktopVals }) {
  return (
<>
<section id="start" aria-labelledby="start-title" style={{ position: "relative", overflow: "hidden", background: "var(--ink)", color: "var(--card)" }}>
  <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "clamp(96px,10vw,144px) clamp(20px,4vw,40px)" }}>
    <div style={{ maxWidth: "920px", margin: "0 auto", textAlign: "center" }}>
      <h2 id="start-title" style={{ margin: "0", fontFamily: "var(--site-serif)", fontWeight: "400", fontSize: "var(--fs-display)", lineHeight: "1.2", letterSpacing: "-.025em" }}>오늘 먹은 한 끼부터,<br />기록해 볼까요?</h2>
      <div style={{ marginTop: "40px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
        <a href={v.iosStoreUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", minWidth: "180px", height: "62px", padding: "0 26px", borderRadius: "16px", background: "var(--card)", color: "var(--ink)", boxSizing: "border-box", transition: "background .3s" }} className="hv-blush">
          <span style={{ fontSize: "12px", lineHeight: "1.3", whiteSpace: "nowrap", color: "var(--muted)" }}>App Store에서 다운로드</span>
          <span style={{ fontSize: "18px", fontFamily: "var(--dinary-font-sans-md)", fontWeight: "500", marginTop: "2px" }}>iPhone</span>
        </a>
        <a href={v.androidStoreUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", minWidth: "180px", height: "62px", padding: "0 26px", borderRadius: "16px", background: "var(--card)", color: "var(--ink)", boxSizing: "border-box", transition: "background .3s" }} className="hv-blush">
          <span style={{ fontSize: "12px", lineHeight: "1.3", whiteSpace: "nowrap", color: "var(--muted)" }}>Google Play에서 다운로드</span>
          <span style={{ fontSize: "18px", fontFamily: "var(--dinary-font-sans-md)", fontWeight: "500", marginTop: "2px" }}>Android</span>
        </a>
      </div>
      <div style={{ marginTop: "20px", fontSize: "12.5px", color: "var(--quiet)" }}>구글 또는 애플 계정으로 간편하게 시작해요</div>
    </div>
  </div>
</section>
</>
  );
}
