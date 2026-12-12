import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { Gowun_Batang, JetBrains_Mono, Jua, Noto_Sans_KR } from "next/font/google";
import { site } from "@/lib/site";
// 본문 · 라벨 글꼴: Pretendard(가변, 쓰는 글자만 내려받는 동적 서브셋). SIL OFL.
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

// 제목 글꼴: 배달의민족 주아체(Jua). 제목에만 씁니다. SIL OFL.
const jua = Jua({ weight: "400", subsets: ["latin"], variable: "--font-jua", display: "swap", preload: false });
// 폰 목업 속 앱 화면은 앱(src/theme 의 F)과 같은 원래 글꼴: 제목 고운바탕 Bold · 본문 Noto Sans KR · 라벨 JetBrains Mono. globals.css 의 .app-ui 에서만 씁니다.
const gowunBatang = Gowun_Batang({ weight: "700", subsets: ["latin"], variable: "--font-gowun-batang", display: "swap", preload: false });
const noto = Noto_Sans_KR({ weight: ["400", "500", "700"], subsets: ["latin"], variable: "--font-noto", display: "swap", preload: false });
const jetbrains = JetBrains_Mono({ weight: "400", subsets: ["latin"], variable: "--font-jetbrains", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  keywords: ["DINARY", "다이너리", "식사 일기", "맛집 기록", "음식 사진", "맛집 지도", "연인 기록", "위시리스트", "푸드 다이어리", "맛집 추천", "도장", "라벨"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  formatDetection: { telephone: false, email: false, address: false },
  verification: {
    ...(site.googleVerification ? { google: site.googleVerification } : {}),
    other: {
      ...(site.naverVerification ? { "naver-site-verification": site.naverVerification } : {}),
      "facebook-domain-verification": "eppa9cugdnpmbahjarn5jxlzf22z33",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: site.name, alternateName: site.alternateNames, url: site.url, logo: `${site.url}/brand/icon.png`, email: site.contactEmail },
    { "@type": "WebSite", name: site.name, alternateName: site.alternateNames, url: site.url, inLanguage: "ko-KR", description: site.description },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${jua.variable} ${gowunBatang.variable} ${noto.variable} ${jetbrains.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        {/* Vercel Web Analytics — 쿠키 없이 방문 수 · 페이지 · 유입 경로 · 기기만 셉니다. */}
        <Analytics />
        {/* GA4 web stream; public measurement ID, separate from Firebase Android. */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-0VZ8V5KKRM" strategy="afterInteractive" />
        <Script id="dinary-ga4-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-0VZ8V5KKRM');
        `}</Script>
      </body>
    </html>
  );
}
