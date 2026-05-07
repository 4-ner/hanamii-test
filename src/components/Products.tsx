const HiponVisual = () => (
  <svg
    viewBox="0 0 400 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
    aria-hidden="true"
  >
    {/* Background gradient */}
    <defs>
      <radialGradient id="hipon-bg" cx="50%" cy="50%" r="70%">
        <stop offset="0%" stopColor="#34D2A6" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#0A0E0C" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="hipon-glow" cx="50%" cy="40%" r="40%">
        <stop offset="0%" stopColor="#34D2A6" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#34D2A6" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="400" height="280" fill="url(#hipon-bg)" />

    {/* Honeycomb hexagons — stamp rally motif */}
    {[
      [100, 80], [160, 80], [220, 80], [280, 80], [340, 80],
      [130, 126], [190, 126], [250, 126], [310, 126],
      [100, 172], [160, 172], [220, 172], [280, 172], [340, 172],
    ].map(([cx, cy], i) => (
      <polygon
        key={i}
        points={`${cx},${(cy ?? 0) - 26} ${(cx ?? 0) + 22},${(cy ?? 0) - 13} ${(cx ?? 0) + 22},${(cy ?? 0) + 13} ${cx},${(cy ?? 0) + 26} ${(cx ?? 0) - 22},${(cy ?? 0) + 13} ${(cx ?? 0) - 22},${(cy ?? 0) - 13}`}
        stroke="#1E2E24"
        strokeWidth="1"
        fill={i % 5 === 0 ? "#34D2A620" : i % 3 === 0 ? "#0F1510" : "none"}
      />
    ))}

    {/* Stamp check marks on some hexes */}
    {[[100, 80], [220, 126], [160, 172]].map(([cx, cy], i) => (
      <g key={`stamp-${i}`}>
        <circle cx={cx} cy={cy} r="16" fill="#34D2A6" fillOpacity="0.9" />
        <path
          d={`M${(cx ?? 0) - 7},${cy} L${(cx ?? 0) - 2},${(cy ?? 0) + 6} L${(cx ?? 0) + 8},${(cy ?? 0) - 6}`}
          stroke="#0A0E0C"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    ))}

    {/* Phone silhouette */}
    <rect
      x="175"
      y="20"
      width="50"
      height="90"
      rx="6"
      stroke="#34D2A6"
      strokeWidth="1.5"
      fill="#0F1510"
    />
    <rect x="188" y="16" width="24" height="3" rx="1.5" fill="#34D2A6" fillOpacity="0.5" />
    <rect x="183" y="30" width="34" height="50" rx="2" fill="#34D2A6" fillOpacity="0.08" />
    <circle cx="200" cy="96" r="4" stroke="#34D2A6" strokeWidth="1" />

    {/* Glow center */}
    <ellipse cx="200" cy="140" rx="80" ry="40" fill="url(#hipon-glow)" />

    {/* Label */}
    <text
      x="200"
      y="244"
      textAnchor="middle"
      fontFamily="monospace"
      fontSize="11"
      fill="#4A5E54"
      letterSpacing="3"
    >
      DIGITAL STAMP RALLY
    </text>
    <text
      x="200"
      y="262"
      textAnchor="middle"
      fontFamily="sans-serif"
      fontSize="18"
      fontWeight="900"
      fill="#34D2A6"
      letterSpacing="2"
    >
      HI!PON!
    </text>
  </svg>
);

const XmergeVisual = () => (
  <svg
    viewBox="0 0 400 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="xmerge-bg" cx="30%" cy="60%" r="60%">
        <stop offset="0%" stopColor="#F5A623" stopOpacity="0.10" />
        <stop offset="100%" stopColor="#0A0E0C" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="400" height="280" fill="url(#xmerge-bg)" />

    {/* Grid lines — data/spreadsheet motif */}
    {[60, 100, 140, 180, 220, 260, 300, 340].map((x) => (
      <line key={`v-${x}`} x1={x} y1="20" x2={x} y2="220" stroke="#1E2E24" strokeWidth="0.5" />
    ))}
    {[40, 80, 120, 160, 200].map((y) => (
      <line key={`h-${y}`} x1="20" y1={y} x2="380" y2={y} stroke="#1E2E24" strokeWidth="0.5" />
    ))}

    {/* Data blocks — file entries */}
    {[
      { x: 60, y: 40, w: 200, label: "leaflet_v3.pdf", color: "#34D2A6" },
      { x: 60, y: 80, w: 240, label: "banner_01.ai", color: "#34D2A6" },
      { x: 60, y: 120, w: 160, label: "poster_final.psd", color: "#F5A623" },
      { x: 60, y: 160, w: 280, label: "catalog_2025.indd", color: "#34D2A6" },
    ].map((row) => (
      <g key={row.label}>
        <rect x={row.x} y={row.y + 2} width={row.w} height="30" rx="2" fill={row.color} fillOpacity="0.07" stroke={row.color} strokeWidth="0.5" strokeOpacity="0.3" />
        <rect x={row.x} y={row.y + 2} width="4" height="30" rx="1" fill={row.color} fillOpacity="0.5" />
        <text x={row.x + 12} y={row.y + 22} fontFamily="monospace" fontSize="10" fill="#8A9E94">
          {row.label}
        </text>
        <circle cx={row.x + row.w - 10} cy={row.y + 17} r="4" fill={row.color} fillOpacity="0.6" />
      </g>
    ))}

    {/* Merge arrow */}
    <path
      d="M320 80 L360 120 L320 160"
      stroke="#F5A623"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M260 120 L360 120"
      stroke="#F5A623"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeDasharray="4 3"
    />

    {/* Output block */}
    <rect x="300" y="188" width="70" height="28" rx="3" fill="#F5A623" fillOpacity="0.15" stroke="#F5A623" strokeWidth="1" />
    <text x="335" y="206" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="#F5A623">
      merged
    </text>

    {/* Label */}
    <text
      x="200"
      y="248"
      textAnchor="middle"
      fontFamily="monospace"
      fontSize="11"
      fill="#4A5E54"
      letterSpacing="3"
    >
      SUBMISSION MANAGEMENT
    </text>
    <text
      x="200"
      y="266"
      textAnchor="middle"
      fontFamily="sans-serif"
      fontSize="18"
      fontWeight="900"
      fill="#F5A623"
      letterSpacing="2"
    >
      Xmerge
    </text>
  </svg>
);

const products = [
  {
    id: "hipon",
    tag: "// product_01",
    name: "HI!PON!",
    tagline: "観光×デジタルスタンプラリー",
    body: "地域の魅力をスマートフォン一つで体験するデジタルスタンプラリープラットフォーム。観光スポットをめぐりながら地域とのつながりを深め、観光DXを推進します。紙のスタンプ帳を超えた、インタラクティブな旅体験を。",
    features: ["QRコードでワンタップ取得", "リアルタイム集計ダッシュボード", "カスタムデザイン対応", "多言語サポート"],
    accentColor: "#34D2A6",
    visual: <HiponVisual />,
  },
  {
    id: "xmerge",
    tag: "// product_02",
    name: "Xmerge",
    tagline: "入稿一括管理SaaS",
    body: "印刷物・デジタル広告の入稿データを一元管理するクラウドサービス。複数のクリエイティブを統合ワークフローで管理し、チーム間の確認・承認プロセスを効率化。制作現場の「もっとラクに」を叶えます。",
    features: ["一括アップロード・管理", "バージョン管理と差分確認", "承認ワークフロー自動化", "フォーマットチェック機能"],
    accentColor: "#F5A623",
    visual: <XmergeVisual />,
  },
];

export default function Products() {
  return (
    <section
      id="products"
      className="py-32 border-t border-[#1E2E24]"
      aria-labelledby="products-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="mb-16 flex flex-col gap-3">
          <span className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-xs tracking-[0.25em] uppercase">
            &lt;products /&gt;
          </span>
          <h2
            id="products-heading"
            className="font-[family-name:var(--font-zen-kaku)] font-black text-[#F0F4F2]"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
          >
            自分たちで、
            <span className="text-[#34D2A6]">つくった</span>
            もの。
          </h2>
        </div>

        {/* Product blocks */}
        <div className="flex flex-col gap-px bg-[#1E2E24]">
          {products.map((product) => (
            <article
              key={product.id}
              className="bg-[#0A0E0C] grid grid-cols-1 lg:grid-cols-2 gap-0"
            >
              {/* Visual side */}
              <div className="relative overflow-hidden bg-[#0D1511] aspect-video lg:aspect-auto min-h-[280px]">
                {product.visual}
              </div>

              {/* Content side */}
              <div className="p-10 lg:p-16 flex flex-col justify-center">
                <div className="mb-6 font-[family-name:var(--font-jetbrains)] text-xs tracking-wider" style={{ color: product.accentColor }}>
                  {product.tag}
                </div>

                <h3
                  className="font-[family-name:var(--font-zen-kaku)] font-black text-[#F0F4F2] mb-2"
                  style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
                >
                  {product.name}
                </h3>
                <p className="font-[family-name:var(--font-inter)] text-sm mb-6" style={{ color: product.accentColor }}>
                  {product.tagline}
                </p>

                <p className="font-[family-name:var(--font-inter)] text-[#8A9E94] leading-relaxed mb-8">
                  {product.body}
                </p>

                {/* Feature list */}
                <ul className="space-y-2 mb-10">
                  {product.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 font-[family-name:var(--font-inter)] text-sm text-[#8A9E94]"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: product.accentColor }}
                        aria-hidden="true"
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-[family-name:var(--font-inter)] font-medium border px-5 py-2.5 rounded-sm w-fit transition-colors duration-200 hover:opacity-80"
                  style={{
                    borderColor: `${product.accentColor}40`,
                    color: product.accentColor,
                  }}
                >
                  詳しく見る
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
