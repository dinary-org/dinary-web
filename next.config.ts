import type { NextConfig } from "next";
import { storeLinks } from "./src/lib/site";

// code-server strips this prefix before forwarding requests to Next.js.
const devProxyPath = process.env.NODE_ENV === "development"
  ? process.env.NEXT_DEV_PROXY_PATH ?? ""
  : "";

const nextConfig: NextConfig = {
  assetPrefix: devProxyPath || undefined,
  images: {
    formats: ["image/avif", "image/webp"],
    path: `${devProxyPath}/_next/image`,
  },
  // 예전 베타 안내 주소(/beta · /beta/android · /beta/ios)는 페이지를 없애고 스토어로 넘겨 줍니다.
  // 인스타그램 스토리 등에 이미 나간 링크가 깨지지 않게 하려는 것입니다.
  async redirects() {
    return [
      { source: "/beta/ios", destination: storeLinks.ios, permanent: true },
      { source: "/beta/android", destination: storeLinks.android, permanent: true },
      { source: "/beta", destination: storeLinks.android, permanent: true },
    ];
  },
  // 초대 링크를 앱으로 바로 여는 확인 파일(Universal Links). 확장자가 없어 JSON 이라고 직접 알려 줍니다.
  // Android 용 assetlinks.json 은 Google Play 의 앱 서명 키 지문을 씁니다(업로드 키 아님).
  async headers() {
    return [
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
  async rewrites() {
    return [
      // 개인정보 처리방침 · 이용약관 · 계정 삭제 안내. dinary-app 의 site/ 페이지를 옮겨 온 정적 HTML 입니다.
      // 앱은 끝에 / 가 붙은 주소(/privacy/)를 열어 /privacy 로 넘어옵니다.
      { source: "/privacy", destination: "/privacy/index.html" },
      { source: "/terms", destination: "/terms/index.html" },
      { source: "/delete-account", destination: "/delete-account/index.html" },
      // 친구 초대(/invite?id=…) · 모임 초대(/meetup?code=…) 링크. 앱을 dinary:// 로 열어 주는 중간 페이지입니다.
      { source: "/invite", destination: "/invite/index.html" },
      { source: "/meetup", destination: "/meetup/index.html" },
      // 기록 공유(/r?t=…) 링크 — 받은 사람의 DINARY 앱에서 그 기록 자세히 화면을 엽니다. 기록 내용은 웹에 보이지 않아요.
      { source: "/r", destination: "/r/index.html" },
      // 위시 폴더 공유(/f?t=…) 링크 — 받은 사람의 DINARY 앱에서 그 폴더를 엽니다. 폴더 내용은 웹에 보이지 않아요.
      { source: "/f", destination: "/f/index.html" },
      ...(devProxyPath
        ? [{ source: `${devProxyPath}/:path*`, destination: "/:path*" }]
        : []),
    ];
  },
};

export default nextConfig;
