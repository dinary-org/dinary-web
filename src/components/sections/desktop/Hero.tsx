// Claude Design 「DINARY Website」에서 옮긴 마크업입니다. 앞으로는 이 파일을 직접 고칩니다.
import type { DesktopVals } from "@/components/Landing";

export default function Hero({ v }: { v: DesktopVals }) {
  return (
<>
<section id="top" style={{ position: "relative", padding: "clamp(104px,10vw,124px) 0 clamp(56px,6vw,80px)" }}>
  <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 clamp(20px,4vw,40px)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,480px),1fr))", gap: "clamp(40px,4vw,56px)", alignItems: "center" }}>
    <div style={{ animation: "fadeUp 1s cubic-bezier(.22,1,.36,1) both" }}>
      <h1 style={{ margin: "0", fontFamily: "var(--site-serif)", fontWeight: "400", fontSize: "var(--fs-display)", lineHeight: "1.2", letterSpacing: "-.025em", color: "var(--ink)" }}>찍는 순간 남는<br />나만의 맛집 기록</h1>
      <p style={{ margin: "32px 0 0", maxWidth: "30em", fontSize: "var(--fs-body)", lineHeight: "1.8", color: "var(--muted)", textWrap: "pretty" }}>다이너리(DINARY)는 사진으로 쓰는 식사 일기예요. 지도 앱의 별점과 리뷰는 누구에게나 같은 정보지만, DINARY에는 그 가게에서 보낸 <span style={{ color: "var(--ink)" }}>나만의 한 끼와 기억</span>이 남아요.</p>
      <div style={{ marginTop: "40px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
        <a href={v.iosStoreUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "center", minWidth: "168px", height: "58px", padding: "0 24px", borderRadius: "16px", background: "var(--ink)", color: "var(--card)", transition: "background .3s" }} className="hv-brick">
          <span style={{ fontSize: "12px", lineHeight: "1.3", whiteSpace: "nowrap", color: "var(--on-ink-muted)" }}>App Store에서 다운로드</span>
          <span style={{ fontSize: "17px", fontFamily: "var(--dinary-font-sans-md)", fontWeight: "500", marginTop: "2px" }}>iPhone</span>
        </a>
        <a href={v.androidStoreUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "center", minWidth: "168px", height: "58px", padding: "0 24px", borderRadius: "16px", background: "var(--ink)", color: "var(--card)", transition: "background .3s" }} className="hv-brick">
          <span style={{ fontSize: "12px", lineHeight: "1.3", whiteSpace: "nowrap", color: "var(--on-ink-muted)" }}>Google Play에서 다운로드</span>
          <span style={{ fontSize: "17px", fontFamily: "var(--dinary-font-sans-md)", fontWeight: "500", marginTop: "2px" }}>Android</span>
        </a>
      </div>
    </div>

    <div style={{ position: "relative", height: v.heroStageH, animation: "fadeUp 1.2s .2s cubic-bezier(.22,1,.36,1) both" }}>
      <figure style={{ position: "absolute", right: "0", top: "2%", width: "min(62%,380px)", margin: "0", padding: "12px 12px 0", background: "var(--card)", boxShadow: "var(--shadow-print)", transform: "rotate(2deg)" }}>
        <img src="/img/sushi-plate.jpg" alt="하늘초밥에서 찍은 모둠 초밥 사진" width="800" height="795" style={{ display: "block", width: "100%", height: "auto", aspectRatio: "1" , objectFit: "cover" }} />
        <figcaption style={{ padding: "12px 2px 14px", fontFamily: "var(--dinary-font-mono)", fontSize: "12px", color: "var(--faint)", textAlign: "right" }}>2026.10.25 14:57</figcaption>
      </figure>
      <div style={{ position: "absolute", left: "0", bottom: "0", zIndex: "1" }}>
        <div style={{ position: "relative", width: v.phSm.w, height: v.phSm.h }}>
          <div style={{ position: "absolute", top: "0", left: "0", width: "410px", height: "864px", transform: v.phSm.t, transformOrigin: "top left", background: "var(--ink)", borderRadius: "58px", padding: "10px", boxSizing: "border-box", boxShadow: "0 50px 90px -40px rgba(28,26,23,.6)" }}>
            <div style={{ width: "390px", height: "844px", borderRadius: "48px", overflow: "hidden", background: "var(--paper)", position: "relative" }}>
              <div style={{ position: "absolute", inset: "0", background: "var(--paper)", overflow: "hidden" }}><div style={{ position: "relative", width: "100%", height: "100%", containerType: "inline-size", background: "var(--paper)", overflow: "hidden" }}><img src="/img/hero-record-fit.jpg" alt="DINARY 기록 상세 화면: 하늘초밥 초밥 사진과 별점, 방문 인증" style={{ position: "absolute", left: "0", top: "12.05cqw", width: "100%", height: "auto", display: "block" }} /><div style={{ position: "absolute", left: "0", right: "0", top: "0", height: "12.05cqw", background: "var(--paper)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 7.4cqw 0 9.5cqw", boxSizing: "border-box", zIndex: "40" }}><span style={{ fontFamily: "-apple-system,'SF Pro Text',var(--dinary-font-sans-bd)", fontWeight: "600", fontSize: "4.3cqw", letterSpacing: "-.02em", color: "var(--ink)", lineHeight: "1" }}>9:41</span><svg viewBox="0 0 70 13" style={{ width: "17.9cqw", height: "auto", display: "block" }} fill="#1c1a17"><rect x="0" y="8" width="3" height="4" rx="1"></rect><rect x="4.8" y="5.8" width="3" height="6.2" rx="1"></rect><rect x="9.6" y="3.4" width="3" height="8.6" rx="1"></rect><rect x="14.4" y="1" width="3" height="11" rx="1"></rect><path d="M30.5 3.2a9.6 9.6 0 0 1 12.6 0l1.2-1.3a11.4 11.4 0 0 0-15 0Zm2.2 2.4a6.4 6.4 0 0 1 8.2 0l1.2-1.3a8.2 8.2 0 0 0-10.6 0Zm2.2 2.4a3.2 3.2 0 0 1 3.8 0l1.2-1.3a5 5 0 0 0-6.2 0Zm1.9 3.6 1.7-1.9a1.8 1.8 0 0 0-3.4 0Z"></path><rect x="47.5" y="0.5" width="19" height="11" rx="3.2" fill="none" stroke="#1c1a17" strokeOpacity=".4"></rect><rect x="49" y="2" width="16" height="8" rx="2"></rect><path d="M68 4v4a2 2 0 0 0 0-4Z" fillOpacity=".45"></path></svg></div><div style={{ position: "absolute", left: "50%", top: "2.6cqw", width: "31cqw", height: "8.6cqw", transform: "translateX(-50%)", borderRadius: "5cqw", background: "var(--app-000000)", zIndex: "41" }}></div><div style={{ position: "absolute", left: "50%", bottom: "2.3cqw", width: "35cqw", height: "1.3cqw", transform: "translateX(-50%)", borderRadius: "1cqw", background: "var(--ink)", zIndex: "41" }}></div></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
</>
  );
}
