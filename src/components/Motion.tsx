"use client";

/**
 * 움직임 조각들.
 * - Count: 화면에 들어오면 0에서 목표 숫자까지 세어 올라갑니다. 서버 렌더와 움직임 줄이기 설정에서는 처음부터 목표 숫자입니다.
 */
import { useEffect, useRef, useState } from "react";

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
