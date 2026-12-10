/**
 * 앱 받기 단추. 원래 사이트 색(먹 · 종이 · 벽돌)에 맞춘 새 설치 UI.
 * - 휴대폰: 기기에 맞는 스토어 하나로 가는 큰 단추(/app 이 iPhone → App Store, 그 밖 → Google Play) + 다른 스토어 글자 링크
 * - 넓은 화면: 회사 로고가 있는 스토어 단추 둘 + 휴대폰 카메라로 찍는 설치 QR
 * tone: "dark" 는 흰 바탕 위(먹색 단추), "light" 는 먹색 바탕 위(종이색 단추).
 */
import { storeLinks } from "@/lib/site";

export const AppleIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.37 12.62c-.02-2.29 1.87-3.39 1.96-3.45-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.47.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.75 2.27-1.6 2.78-.41 6.89 1.15 9.14.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.43-3.66zM14.1 5.89c.63-.77 1.06-1.83.94-2.89-.91.04-2.01.61-2.66 1.37-.58.67-1.09 1.75-.96 2.79 1.02.08 2.05-.51 2.68-1.27z" />
  </svg>
);

export const PlayIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4.2 2.6 13.6 12l-9.4 9.4c-.33-.18-.55-.54-.55-.98V3.58c0-.44.22-.8.55-.98z" fill="#00c3ff" />
    <path d="m16.7 8.9-3.1 3.1-9.4-9.4c.3-.16.7-.16 1.06.04l11.44 6.26z" fill="#00f076" />
    <path d="m16.7 15.1-11.44 6.26c-.36.2-.76.2-1.06.04l9.4-9.4 3.1 3.1z" fill="#ff3a44" />
    <path d="M20.1 10.76c.75.41.75 1.07 0 1.48l-3.4 1.86-3.1-3.1 3.1-3.1 3.4 1.86z" fill="#ffd400" />
  </svg>
);

/** 넓은 화면: 스토어 단추 둘 + QR */
export function InstallDesk({ tone = "dark", center = false }: { tone?: "dark" | "light"; center?: boolean }) {
  return (
    <div className={`install install--${tone}${center ? " install--center" : ""}`}>
      <div className="badges">
        <a className="badge" href={storeLinks.ios} target="_blank" rel="noopener noreferrer">
          <AppleIcon size={24} />
          <span><small>App Store에서</small>iPhone용 받기</span>
        </a>
        <a className="badge" href={storeLinks.android} target="_blank" rel="noopener noreferrer">
          <PlayIcon size={21} />
          <span><small>Google Play에서</small>Android용 받기</span>
        </a>
      </div>
      <figure className="qr">
        <img src="/brand/qr-app.svg" alt="DINARY 설치 QR 코드" width={76} height={76} />
        <figcaption>휴대폰 카메라로 찍으면<br />기기에 맞는 스토어가 열려요</figcaption>
      </figure>
    </div>
  );
}

/** 휴대폰: 기기에 맞는 스토어로 가는 큰 단추 + 다른 스토어 글자 링크 */
export function InstallTouch({ tone = "dark", center = false }: { tone?: "dark" | "light"; center?: boolean }) {
  return (
    <div className={`install install--touch install--${tone}${center ? " install--center" : ""}`}>
      <a className="install__go" href="/app">
        DINARY 앱 받기
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </a>
      <p className="install__alt">
        <a href={storeLinks.ios} target="_blank" rel="noopener noreferrer"><AppleIcon size={15} /> App Store</a>
        <a href={storeLinks.android} target="_blank" rel="noopener noreferrer"><PlayIcon size={14} /> Google Play</a>
      </p>
    </div>
  );
}
