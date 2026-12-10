// 데스크톱 설치 QR(public/brand/qr-app.svg)을 만듭니다. QR 은 /app 으로 가고, /app 이 기기에 맞는 스토어로 넘겨 줍니다.
// 사이트 주소를 바꿨다면 다시 실행하세요: node scripts/make-qr.mjs
import { writeFileSync } from "node:fs";
import QRCode from "qrcode";

const url = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://dinary.app") + "/app";
const svg = await QRCode.toString(url, {
  type: "svg",
  margin: 0,
  errorCorrectionLevel: "M",
  color: { dark: "#17140f", light: "#0000" },
});
writeFileSync(new URL("../public/brand/qr-app.svg", import.meta.url), svg);
console.log("wrote public/brand/qr-app.svg ->", url);
