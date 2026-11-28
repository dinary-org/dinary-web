/**
 * 사이트 전체에서 쓰는 값.
 * 개인정보 처리방침 · 이용약관 · 계정 삭제 안내는 이 사이트의 public/{privacy,terms,delete-account} 에 있습니다.
 */
export const site = {
  name: "DINARY",
  // 한글 이름. 「다이너리」로 검색해도 나오도록 제목 · 설명 · 구조화 데이터에 함께 씁니다.
  alternateNames: ["다이너리", "Dinary"],
  // 정식 주소. www.dinary.app 은 Vercel 에서 이 주소로 넘겨 줍니다. 다른 주소로 바꿀 때만 NEXT_PUBLIC_SITE_URL 을 쓰세요.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dinary.app",
  title: "다이너리 DINARY - 찍는 순간 남는 나만의 맛집 기록",
  // 검색 결과 · 공유 미리보기 설명. 네이버 서치어드바이저 권장대로 80자 이내로 둡니다.
  description: "사진으로 쓰는 식사 일기 다이너리(DINARY). 지도 앱의 별점과 리뷰 대신, 그 가게에서 보낸 나만의 한 끼와 기억이 남아요.",
  contactEmail: "contact.dinary@gmail.com",
  privacyUrl: "/privacy",
  termsUrl: "/terms",
  deleteAccountUrl: "/delete-account",
  /**
   * 검색 등록 확인 코드. Google Search Console · 네이버 서치어드바이저의 「HTML 태그」 방식에서
   * content="…" 안의 값만 넣으면 모든 페이지 <head> 에 확인 태그가 들어갑니다. 비어 있으면 넣지 않습니다.
   */
  googleVerification: "",
  naverVerification: "85bafea51d2cf6dca510dbdef2adad5dfa0e639e",
} as const;

/**
 * 스토어 주소. iOS 는 2026-11 정식 출시되어 사이트의 iPhone 단추가 모두 App Store 로 갑니다.
 */
export const storeLinks = {
  ios: "https://apps.apple.com/kr/app/id6823849229",
};

/**
 * 베타 테스트 참여 안내 페이지(public/beta-ios.html · public/beta.html).
 * iOS 는 정식 출시로 사이트 단추에서 빠졌지만 /beta/ios 페이지는 그대로 둡니다. Android 단추는 아직 여기를 가리킵니다.
 */
export const betaLinks = {
  ios: "/beta/ios",
  android: "/beta/android",
};
