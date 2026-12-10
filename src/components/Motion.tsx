"use client";

/**
 * 움직임 조각들.
 * - Count: 화면에 들어오면 0에서 목표 숫자까지 세어 올라갑니다. 서버 렌더와 움직임 줄이기 설정에서는 처음부터 목표 숫자입니다.
 * - PhotoStrip: 식사 사진이 천천히 흘러가는 띠. 마우스를 올리거나 움직임 줄이기면 멈춥니다.
 */
import { useEffect, useRef, useState } from "react";
import { P } from "@/lib/content";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Count({ to, ms = 1200 }: { to: number; ms?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    // 이미 화면 위쪽을 지나간 숫자는 세지 않습니다.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / ms);
          setN(Math.round(to * (1 - Math.pow(2, -10 * p))));
          if (p < 1) raf = requestAnimationFrame(tick);
          else setN(to);
        };
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, ms]);
  return <span ref={ref} className="count">{n}</span>;
}

const STRIP: [string, string][] = [
  ["sushi-plate", "10.25 · 하늘초밥"],
  ["latte", "10.02 · 느린커피"],
  ["dumplings", "10.03 · 온기만두"],
  ["ramen", "10.08 · 하루라멘"],
  ["tteokbokki-bowl", "10.11 · 빨간냄비"],
  ["pasta", "10.14 · 오솔길"],
  ["skewers", "10.17 · 모닥꼬치"],
  ["bibimbap", "10.22 · 한그릇"],
  ["dessert", "10.27"],
  ["kimchi", "10.30"],
];

/** 사진이 흘러가는 띠. 같은 목록을 두 번 이어 붙여 끊김 없이 돕니다. 사진은 장식이라 읽기 도구에는 숨깁니다. */
export function PhotoStrip({ dark = false }: { dark?: boolean }) {
  const row = [...STRIP, ...STRIP];
  return (
    <div className={`strip${dark ? " strip--dark" : ""}`} aria-hidden="true">
      <div className="strip__track">
        {row.map(([k, cap], i) => (
          <figure className="strip__item" key={i} style={{ rotate: `${((i * 7) % 5) - 2}deg` }}>
            <img src={P + k + ".jpg"} alt="" width={168} height={168} loading="lazy" decoding="async" />
            <figcaption>{cap}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
