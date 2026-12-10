// 휴대폰 아래 고정 설치 막대. 첫 화면을 지나면 올라오고, 마지막 장(설치 단추가 있는 곳)에 닿으면 내려갑니다.
import type { MobileVals } from "@/components/Landing";

export default function StickyBar({ v }: { v: MobileVals }) {
  return (
    <div className="dock" data-show={v.showBar ? "1" : "0"} aria-hidden={!v.showBar}>
      <div className="dock__bar">
        <img src="/brand/icon.png" alt="" width="38" height="38" className="dock__icon" />
        <div className="dock__text">
          <strong>DINARY</strong>
          <span>사진으로 쓰는 식사 일기</span>
        </div>
        <a href="/app" className="dock__go" tabIndex={v.showBar ? 0 : -1}>
          앱 받기
        </a>
      </div>
    </div>
  );
}
