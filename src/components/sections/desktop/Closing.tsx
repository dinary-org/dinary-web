// Claude Design 「DINARY Website」에서 옮긴 마크업입니다. 앞으로는 이 파일을 직접 고칩니다.
import { InstallDesk, InstallTouch } from "@/components/Install";
import type { DesktopVals } from "@/components/Landing";

export default function Closing({ v }: { v: DesktopVals }) {
  return (
<>
<section id="start" aria-labelledby="start-title" style={{ position: "relative", overflow: "hidden", background: "#1c1a17", color: "#fbfaf6" }}>
  <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "clamp(96px,10vw,144px) clamp(20px,4vw,40px) 0" }}>
    <div style={{ maxWidth: "920px", margin: "0 auto", textAlign: "center" }}>
      <div style={{ fontFamily: "var(--dinary-font-mono)", fontSize: "14px", letterSpacing: ".04em", color: "#cdc6b8" }}>START YOUR DINARY</div>
      <h2 id="start-title" style={{ margin: "24px 0 0", fontFamily: "var(--site-serif)", fontWeight: "400", fontSize: "clamp(38px,6.4vw,84px)", lineHeight: "1.18", letterSpacing: "-.01em" }}>오늘 먹은 한 끼부터,<br />기록해 볼까요<span style={{ color: "#e08a63" }}>?</span></h2>
      <div style={{ marginTop: "40px" }}>
        <div className="only-desk"><InstallDesk tone="light" center /></div>
        <div className="only-touch"><InstallTouch tone="light" center /></div>
      </div>
      <div style={{ marginTop: "20px", fontSize: "12.5px", color: "#a29a8c" }}>구글 또는 애플 계정으로 간편하게 시작해요</div>
    </div>
  </div>
  <div aria-hidden="true" style={{ marginTop: "clamp(64px,7vw,80px)", overflow: "hidden" }}>
    <div style={{ transform: "translateY(18%)", textAlign: "center", fontFamily: "var(--dinary-font-mono)", fontSize: "22vw", lineHeight: ".8", letterSpacing: "-.01em", color: "rgba(251,250,246,.05)", userSelect: "none" }}>DINARY</div>
  </div>
</section>
</>
  );
}
