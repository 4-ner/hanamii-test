const works = [
  {
    id: "w01",
    label: "01",
    title: "観光DXプロジェクト・離島連携スタンプラリー",
    summary:
      "沖縄離島エリアの観光促進を目的に、複数島をまたぐデジタルスタンプラリーシステムを構築。HI!PON!を基盤に独自UI拡張を実施。",
    tags: ["観光DX", "モバイルアプリ", "HI!PON!", "React Native"],
    year: "2024",
    color: "#34D2A6",
  },
  {
    id: "w02",
    label: "02",
    title: "地域メディアCMSリニューアル",
    summary:
      "地域情報メディアの編集・管理システムをフルリニューアル。記事管理からSEO最適化、マルチデバイス対応まで一貫して設計・開発。",
    tags: ["CMS開発", "Next.js", "システム開発", "SEO"],
    year: "2024",
    color: "#8A9E94",
  },
  {
    id: "w03",
    title: "教育機関向けAIアシスタント基盤",
    label: "03",
    summary:
      "学生・教員の質問対応を自動化するAIアシスタントシステムを設計・実装。RAGアーキテクチャにより機関固有の知識を安全に活用。",
    tags: ["AI実装", "RAG", "LLM", "TypeScript"],
    year: "2025",
    color: "#34D2A6",
  },
];

export default function Works() {
  return (
    <section
      id="works"
      className="py-32 border-t border-[#1E2E24]"
      aria-labelledby="works-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="mb-16 flex flex-col gap-3">
          <span className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-xs tracking-[0.25em] uppercase">
            &lt;works /&gt;
          </span>
          <h2
            id="works-heading"
            className="font-[family-name:var(--font-zen-kaku)] font-black text-[#F0F4F2]"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
          >
            選ばれた
            <span className="text-[#34D2A6]">実績</span>
            たち。
          </h2>
          <p className="font-[family-name:var(--font-inter)] text-[#4A5E54] text-sm font-[family-name:var(--font-jetbrains)] tracking-wider">
            {"// all client names are fictional per privacy policy"}
          </p>
        </div>

        {/* Works list */}
        <div className="flex flex-col gap-px bg-[#1E2E24]">
          {works.map((work) => (
            <article
              key={work.id}
              className="group relative bg-[#0A0E0C] hover:bg-[#0F1510] transition-colors duration-300 p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[80px_1fr_auto] gap-6 items-start overflow-hidden"
            >
              {/* Sheen on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                aria-hidden="true"
                style={{
                  background: `linear-gradient(105deg, transparent 40%, ${work.color}08 50%, transparent 60%)`,
                }}
              />

              {/* Number */}
              <div className="font-[family-name:var(--font-jetbrains)] text-[#2A3E30] text-3xl font-medium select-none group-hover:text-[#1E2E24] transition-colors">
                {work.label}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="font-[family-name:var(--font-zen-kaku)] font-bold text-[#F0F4F2] text-xl lg:text-2xl mb-3 group-hover:text-[#34D2A6] transition-colors duration-300">
                  {work.title}
                </h3>
                <p className="font-[family-name:var(--font-inter)] text-[#8A9E94] text-sm leading-relaxed mb-5 max-w-xl">
                  {work.summary}
                </p>
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {work.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-[family-name:var(--font-jetbrains)] text-[10px] px-2 py-1 border border-[#1E2E24] text-[#4A5E54] tracking-wider rounded-sm group-hover:border-[#2A3E30] transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Year + arrow */}
              <div className="flex flex-row lg:flex-col items-center lg:items-end gap-4 lg:gap-2 relative z-10">
                <span className="font-[family-name:var(--font-jetbrains)] text-[#2A3E30] text-sm">
                  {work.year}
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="text-[#2A3E30] group-hover:text-[#34D2A6] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                  aria-hidden="true"
                >
                  <path
                    d="M4 16L16 4M16 4H8M16 4V12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </article>
          ))}
        </div>

        {/* View all CTA */}
        <div className="mt-10 flex justify-end">
          <a
            href="#contact"
            className="font-[family-name:var(--font-jetbrains)] text-xs text-[#4A5E54] hover:text-[#34D2A6] transition-colors flex items-center gap-2 tracking-wider"
          >
            {"// view all works"}
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
