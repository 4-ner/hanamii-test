"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const hero = heroRef.current;
    const glow = glowRef.current;
    if (!hero || !glow) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      glow.style.background = `radial-gradient(ellipse 60% 50% at ${x}% ${y}%, rgba(52, 210, 166, 0.18) 0%, transparent 70%)`;
    };

    hero.addEventListener("mousemove", handleMouseMove);
    return () => hero.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden hero-gradient grain"
      aria-label="ヒーローセクション"
    >
      {/* Cursor-follow glow */}
      <div
        ref={glowRef}
        className="absolute inset-0 pointer-events-none transition-[background] duration-300 z-[2]"
        aria-hidden="true"
      />

      {/* Hex pattern layer */}
      <div
        className="absolute inset-0 hex-pattern opacity-30 z-[1]"
        aria-hidden="true"
      />

      {/* Vertical lines */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        aria-hidden="true"
      >
        {[20, 40, 60, 80].map((pos) => (
          <div
            key={pos}
            className="absolute top-0 bottom-0 w-px bg-[#1E2E24]/40"
            style={{ left: `${pos}%` }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-20">
        {/* Section label */}
        <div className="mb-10 flex items-center gap-3">
          <span className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-xs tracking-[0.25em] uppercase">
            &lt;hero /&gt;
          </span>
          <div className="h-px flex-1 max-w-20 bg-gradient-to-r from-[#34D2A6]/40 to-transparent" />
        </div>

        {/* Main headline */}
        <h1
          className="font-[family-name:var(--font-zen-kaku)] font-black leading-[1.1] text-[#F0F4F2] max-w-4xl"
          style={{ fontSize: "clamp(2.8rem, 8vw, 6rem)" }}
        >
          <span className="text-[#4A5E54]">&#123;</span>
          <span className="text-[#34D2A6]"> できたらいいな </span>
          <span className="text-[#4A5E54]">&#125;</span>
          <br />
          <span>を、AND する。</span>
        </h1>

        {/* Sub headline */}
        <p className="mt-8 text-[#8A9E94] max-w-xl leading-relaxed font-[family-name:var(--font-inter)]">
          AI時代の今、人と技術と発想を
          <strong className="text-[#F0F4F2] font-medium">AND する</strong>
          。<br />
          半径5mから笑顔をつなぎ、ゼロからイチ、イチからヒャクへ。
        </p>

        {/* Decorative prompt input */}
        <div
          className="mt-12 max-w-lg"
          aria-label="装飾的なプロンプト入力欄（機能しません）"
          role="presentation"
        >
          <div className="border border-[#2A3E30] bg-[#0F1510]/80 backdrop-blur-sm rounded-sm px-4 py-3 flex items-center gap-3">
            <span className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-sm select-none">
              &#62;
            </span>
            <span
              className="font-[family-name:var(--font-jetbrains)] text-[#4A5E54] text-sm cursor-blink"
              aria-hidden="true"
            >
              何をANDしますか？
            </span>
          </div>
          <p className="mt-2 font-[family-name:var(--font-jetbrains)] text-[#2A3E30] text-[10px] tracking-wider">
            {"// powered by AND × imagination"}
          </p>
        </div>

        {/* CTAs */}
        <div className="mt-12 flex flex-wrap gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#34D2A6] text-[#0A0E0C] font-[family-name:var(--font-inter)] text-sm font-medium rounded-sm hover:bg-[#5EEAD4] transition-colors duration-200 glow-emerald"
          >
            プロジェクトを相談する
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 7h8M8 4l3 3-3 3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="#works"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#2A3E30] text-[#8A9E94] font-[family-name:var(--font-inter)] text-sm rounded-sm hover:border-[#34D2A6] hover:text-[#34D2A6] transition-colors duration-200"
          >
            制作実績を見る
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-24 grid grid-cols-3 gap-8 max-w-lg border-t border-[#1E2E24] pt-8">
          {[
            { value: "10+", label: "years" },
            { value: "200+", label: "projects" },
            { value: "2", label: "products" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-[family-name:var(--font-zen-kaku)] font-black text-3xl text-[#F0F4F2]">
                {stat.value}
              </div>
              <div className="font-[family-name:var(--font-jetbrains)] text-[10px] text-[#4A5E54] tracking-[0.2em] uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-[family-name:var(--font-jetbrains)] text-[#2A3E30] text-[10px] tracking-[0.25em] uppercase">
          scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#2A3E30] to-transparent" />
      </div>
    </section>
  );
}
