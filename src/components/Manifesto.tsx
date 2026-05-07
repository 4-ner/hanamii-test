export default function Manifesto() {
  return (
    <section
      id="manifesto"
      className="relative py-32 overflow-hidden"
      aria-label="マニフェスト"
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2A3E30] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2A3E30] to-transparent" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#34D2A6]/4 blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-10">
        <div className="mb-4">
          <span className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-xs tracking-[0.25em] uppercase">
            {"// manifesto"}
          </span>
        </div>

        <blockquote className="relative">
          {/* Large decorative quote */}
          <span
            className="absolute -top-8 -left-4 font-[family-name:var(--font-zen-kaku)] font-black text-8xl text-[#1E2E24] select-none leading-none"
            aria-hidden="true"
          >
            &#34;
          </span>

          <p
            className="font-[family-name:var(--font-zen-kaku)] font-black text-[#F0F4F2] leading-[1.4] relative z-10"
            style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)" }}
          >
            AIが加速する時代に、
            <br />
            <span className="text-[#34D2A6]">人と人をつなぐ</span>のは
            <br />
            やっぱり、アイデアと誠実さだ。
          </p>

          <footer className="mt-8 flex items-center gap-4">
            <div className="h-px w-12 bg-[#34D2A6]" />
            <cite className="not-italic font-[family-name:var(--font-inter)] text-[#4A5E54] text-sm tracking-wider">
              株式会社AND — Our Belief
            </cite>
          </footer>
        </blockquote>

        {/* Philosophy tags */}
        <div className="mt-12 flex flex-wrap gap-3">
          {[
            "ゼロからイチ",
            "イチからヒャク",
            "半径5mの笑顔",
            "人と人をつなぐ",
            "ANDする",
          ].map((tag) => (
            <span
              key={tag}
              className="font-[family-name:var(--font-zen-kaku)] text-sm px-3 py-1.5 border border-[#1E2E24] text-[#4A5E54] rounded-sm"
            >
              &#123; {tag} &#125;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
