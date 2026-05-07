const capabilities = [
  {
    tag: "// engineering",
    title: "Engineering",
    desc: "システム開発・AI実装",
    body: "Webアプリ・業務システムの設計・開発から、AIモデル統合まで。スケーラブルな技術基盤をフルスタックで構築します。",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10"
        aria-hidden="true"
      >
        <rect x="4" y="8" width="40" height="32" rx="3" stroke="#34D2A6" strokeWidth="1.5" />
        <path d="M4 16h40" stroke="#34D2A6" strokeWidth="1.5" />
        <circle cx="10" cy="12" r="1.5" fill="#34D2A6" />
        <circle cx="16" cy="12" r="1.5" fill="#2A3E30" />
        <circle cx="22" cy="12" r="1.5" fill="#2A3E30" />
        <path d="M16 26l-4 4 4 4" stroke="#34D2A6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 26l4 4-4 4" stroke="#8A9E94" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 24l-2 12" stroke="#4A5E54" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    tag: "// design",
    title: "Design",
    desc: "UI/UX・ブランド",
    body: "ユーザー体験の設計からビジュアルアイデンティティまで。使いやすく、美しく、記憶に残るデザインを追求します。",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10"
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="18" stroke="#34D2A6" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="10" stroke="#2A3E30" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="3" fill="#34D2A6" />
        <line x1="24" y1="6" x2="24" y2="14" stroke="#34D2A6" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="24" y1="34" x2="24" y2="42" stroke="#4A5E54" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="6" y1="24" x2="14" y2="24" stroke="#4A5E54" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="34" y1="24" x2="42" y2="24" stroke="#34D2A6" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    tag: "// product",
    title: "Product",
    desc: "自社プロダクト開発",
    body: "HI!PON!やXmergeをはじめ、課題を自社プロダクトとして昇華。観光DXから業務効率化まで、自ら市場に問いかけます。",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10"
        aria-hidden="true"
      >
        <path
          d="M24 4L44 16V32L24 44L4 32V16L24 4Z"
          stroke="#34D2A6"
          strokeWidth="1.5"
        />
        <path
          d="M24 4L44 16M24 4L4 16M44 16V32M4 16V32M44 32L24 44M4 32L24 44"
          stroke="#2A3E30"
          strokeWidth="1"
        />
        <path d="M24 4v40M4 16l40 0M4 32l20-12 20 12" stroke="#1E2E24" strokeWidth="1" />
        <circle cx="24" cy="24" r="5" fill="#34D2A6" fillOpacity="0.2" stroke="#34D2A6" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    tag: "// ops",
    title: "Ops",
    desc: "継続支援・運用保守",
    body: "リリースがゴールではありません。継続的な改善・監視・サポートで、プロダクトを育てていきます。",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10"
        aria-hidden="true"
      >
        <path
          d="M24 8C33 8 40 15 40 24C40 33 33 40 24 40"
          stroke="#34D2A6"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M24 40C15 40 8 33 8 24C8 15 15 8 24 8"
          stroke="#2A3E30"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="3 3"
        />
        <path
          d="M24 14V24L30 30"
          stroke="#34D2A6"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="2" fill="#34D2A6" />
        <path d="M38 8l2 6-6-2" stroke="#34D2A6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Capabilities() {
  return (
    <section
      id="service"
      className="py-32 border-t border-[#1E2E24]"
      aria-labelledby="capabilities-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="mb-16 flex flex-col gap-3">
          <span className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-xs tracking-[0.25em] uppercase">
            &lt;services /&gt;
          </span>
          <h2
            id="capabilities-heading"
            className="font-[family-name:var(--font-zen-kaku)] font-black text-[#F0F4F2]"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
          >
            できることを、
            <span className="text-[#34D2A6]">AND</span>
            する。
          </h2>
          <p className="font-[family-name:var(--font-inter)] text-[#8A9E94] max-w-lg leading-relaxed">
            単一の専門性ではなく、複数の力を掛け合わせることで、
            クライアントの「できたらいいな」を現実にします。
          </p>
        </div>

        {/* Capability grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1E2E24]">
          {capabilities.map((cap) => (
            <article
              key={cap.tag}
              className="relative bg-[#0A0E0C] p-8 group hover:bg-[#0F1510] transition-colors duration-300 card-sheen overflow-hidden"
            >
              <div className="relative z-10">
                {/* Tag */}
                <div className="mb-6 font-[family-name:var(--font-jetbrains)] text-[#4A5E54] text-xs tracking-wider group-hover:text-[#34D2A6] transition-colors duration-300">
                  {cap.tag}
                </div>

                {/* Icon */}
                <div className="mb-6">{cap.icon}</div>

                {/* Title */}
                <h3 className="font-[family-name:var(--font-zen-kaku)] font-bold text-[#F0F4F2] text-xl mb-1">
                  {cap.title}
                </h3>
                <div className="font-[family-name:var(--font-inter)] text-[#34D2A6] text-sm mb-4">
                  {cap.desc}
                </div>

                {/* Description */}
                <p className="font-[family-name:var(--font-inter)] text-[#8A9E94] text-sm leading-relaxed">
                  {cap.body}
                </p>

                {/* Bottom border accent on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#34D2A6] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
