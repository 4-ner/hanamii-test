const OkinawaMap = () => (
  <svg
    viewBox="0 0 200 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full opacity-70"
    aria-hidden="true"
  >
    {/* Simplified Okinawa main island silhouette */}
    <path
      d="M100 20 C115 22, 130 30, 138 45 C145 58, 148 72, 142 85 C136 98, 125 105, 118 118 C112 130, 110 142, 105 152 C100 162, 92 168, 86 160 C80 152, 78 140, 82 128 C86 116, 92 108, 88 96 C84 84, 72 80, 68 68 C64 56, 68 42, 78 34 C88 26, 94 19, 100 20Z"
      stroke="#34D2A6"
      strokeWidth="1"
      fill="#34D2A6"
      fillOpacity="0.06"
    />

    {/* Surrounding smaller islands */}
    <ellipse cx="60" cy="160" rx="10" ry="6" stroke="#2A3E30" strokeWidth="0.8" fill="none" />
    <ellipse cx="45" cy="180" rx="7" ry="4" stroke="#1E2E24" strokeWidth="0.8" fill="none" />
    <ellipse cx="75" cy="195" rx="12" ry="5" stroke="#2A3E30" strokeWidth="0.8" fill="none" />
    <ellipse cx="130" cy="140" rx="8" ry="4" stroke="#1E2E24" strokeWidth="0.8" fill="none" />
    <ellipse cx="150" cy="100" rx="5" ry="3" stroke="#1E2E24" strokeWidth="0.8" fill="none" />

    {/* Location pin */}
    <circle cx="105" cy="75" r="5" fill="#34D2A6" />
    <circle cx="105" cy="75" r="10" stroke="#34D2A6" strokeWidth="1" strokeOpacity="0.3" />
    <circle cx="105" cy="75" r="16" stroke="#34D2A6" strokeWidth="0.5" strokeOpacity="0.15" />

    {/* Coordinate text */}
    <text x="100" y="218" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#2A3E30" letterSpacing="1">
      26.2553° N, 127.6770° E
    </text>
  </svg>
);

const TokyoMap = () => (
  <svg
    viewBox="0 0 200 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full opacity-70"
    aria-hidden="true"
  >
    {/* Grid representing Tokyo urban layout */}
    {[40, 60, 80, 100, 120, 140, 160].map((x) => (
      <line key={`v${x}`} x1={x} y1="30" x2={x} y2="200" stroke="#1E2E24" strokeWidth="0.5" />
    ))}
    {[40, 60, 80, 100, 120, 140, 160, 180].map((y) => (
      <line key={`h${y}`} x1="30" y1={y} x2="170" y2={y} stroke="#1E2E24" strokeWidth="0.5" />
    ))}

    {/* City blocks */}
    {[
      [42, 42, 36, 16],
      [82, 42, 56, 16],
      [142, 62, 16, 16],
      [42, 82, 16, 16],
      [62, 62, 16, 36],
      [102, 62, 36, 16],
      [42, 102, 56, 16],
      [102, 102, 16, 36],
      [122, 82, 16, 16],
      [62, 122, 36, 36],
      [122, 122, 36, 16],
      [42, 142, 16, 16],
    ].map(([x, y, w, h], i) => (
      <rect
        key={i}
        x={x}
        y={y}
        width={w}
        height={h}
        fill={i % 4 === 0 ? "#34D2A6" : "#0F1510"}
        fillOpacity={i % 4 === 0 ? 0.12 : 0.5}
        stroke="#1E2E24"
        strokeWidth="0.5"
      />
    ))}

    {/* Location pin at Minato-ku area */}
    <circle cx="105" cy="95" r="5" fill="#34D2A6" />
    <circle cx="105" cy="95" r="10" stroke="#34D2A6" strokeWidth="1" strokeOpacity="0.3" />
    <circle cx="105" cy="95" r="16" stroke="#34D2A6" strokeWidth="0.5" strokeOpacity="0.15" />

    {/* Coordinate text */}
    <text x="100" y="218" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#2A3E30" letterSpacing="1">
      35.6762° N, 139.6503° E
    </text>
  </svg>
);

const studios = [
  {
    id: "okinawa",
    tag: "// hq",
    name: "沖縄本社",
    addressJa: "沖縄県浦添市西原3-3-3 ISTビル4F",
    addressEn: "IST Bldg. 4F, 3-3-3 Nishihara, Urasoe, Okinawa",
    tel: "098-879-6565",
    mapVisual: <OkinawaMap />,
  },
  {
    id: "tokyo",
    tag: "// branch",
    name: "東京支社",
    addressJa: "東京都港区西麻布1-8-15 KLAR3F",
    addressEn: "KLAR 3F, 1-8-15 Nishi-Azabu, Minato-ku, Tokyo",
    tel: "03-6432-9675",
    mapVisual: <TokyoMap />,
  },
];

export default function Studio() {
  return (
    <section
      id="studio"
      className="py-32 border-t border-[#1E2E24]"
      aria-labelledby="studio-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="mb-16 flex flex-col gap-3">
          <span className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-xs tracking-[0.25em] uppercase">
            &lt;studio /&gt;
          </span>
          <h2
            id="studio-heading"
            className="font-[family-name:var(--font-zen-kaku)] font-black text-[#F0F4F2]"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
          >
            拠点は
            <span className="text-[#34D2A6]">沖縄</span>
            と
            <span className="text-[#34D2A6]">東京</span>
            。
          </h2>
        </div>

        {/* Studio cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#1E2E24]">
          {studios.map((studio) => (
            <article
              key={studio.id}
              className="bg-[#0A0E0C] p-0 overflow-hidden group"
            >
              {/* Map visual */}
              <div className="relative h-56 bg-[#0D1511] overflow-hidden">
                {studio.mapVisual}
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E0C] via-transparent to-transparent" />
                {/* Tag badge */}
                <div className="absolute top-4 left-4">
                  <span className="font-[family-name:var(--font-jetbrains)] text-xs text-[#34D2A6] tracking-wider border border-[#34D2A6]/20 px-2 py-1 bg-[#0A0E0C]/60 backdrop-blur-sm rounded-sm">
                    {studio.tag}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-8">
                <h3 className="font-[family-name:var(--font-zen-kaku)] font-bold text-[#F0F4F2] text-2xl mb-4">
                  {studio.name}
                </h3>
                <address className="not-italic">
                  <p className="font-[family-name:var(--font-inter)] text-[#8A9E94] text-sm mb-1">
                    {studio.addressJa}
                  </p>
                  <p className="font-[family-name:var(--font-jetbrains)] text-[#4A5E54] text-xs mb-4">
                    {studio.addressEn}
                  </p>
                  <a
                    href={`tel:${studio.tel.replace(/-/g, "")}`}
                    className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-sm hover:text-[#5EEAD4] transition-colors"
                  >
                    {studio.tel}
                  </a>
                </address>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
