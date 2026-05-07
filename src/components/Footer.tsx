import Link from "next/link";

const footerColumns = [
  {
    title: "Service",
    links: [
      { label: "システム開発", href: "#service" },
      { label: "UI/UX設計", href: "#service" },
      { label: "グラフィックデザイン", href: "#service" },
      { label: "運用保守", href: "#service" },
      { label: "AI実装", href: "#service" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "沖縄本社", href: "#studio" },
      { label: "東京支社", href: "#studio" },
      { label: "会社概要", href: "#" },
      { label: "採用情報", href: "#" },
    ],
  },
  {
    title: "Knowledge",
    links: [
      { label: "HI!PON!", href: "#products" },
      { label: "Xmerge", href: "#products" },
      { label: "制作実績", href: "#works" },
      { label: "お問い合わせ", href: "#contact" },
    ],
  },
];

const socials = [
  {
    label: "Note",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M2 2h12v12H2z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M5 6h6M5 8h4M5 10h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M9.5 5.5H8.5C7.95 5.5 7.5 5.95 7.5 6.5V7.5H9.5L9 9.5H7.5V14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="12" height="12" rx="3.5" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="11.5" cy="4.5" r="0.75" fill="currentColor" />
      </svg>
    ),
  },
];

export default function Footer() {
  const currentYear = 2025;

  return (
    <footer
      className="border-t border-[#1E2E24] bg-[#0A0E0C]"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        {/* Top row: logo + nav columns */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a
              href="#"
              className="inline-flex items-center gap-1.5 mb-4 group"
              aria-label="AND — トップへ"
            >
              <span className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-xs opacity-60">&lt;</span>
              <span className="font-[family-name:var(--font-zen-kaku)] font-black text-xl text-[#F0F4F2] group-hover:text-[#34D2A6] transition-colors">
                AND
              </span>
              <span className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-xs opacity-60">/&gt;</span>
            </a>
            <p className="font-[family-name:var(--font-inter)] text-[#4A5E54] text-sm leading-relaxed max-w-xs mb-6">
              できたらいいな♪ を、一緒につくる。
              <br />
              沖縄発のデジタルスタジオ。
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-8 h-8 flex items-center justify-center border border-[#1E2E24] text-[#4A5E54] hover:border-[#34D2A6] hover:text-[#34D2A6] transition-colors rounded-sm"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="font-[family-name:var(--font-jetbrains)] text-xs text-[#34D2A6] tracking-[0.2em] uppercase mb-5">
                {"// "}{col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-[family-name:var(--font-inter)] text-sm text-[#4A5E54] hover:text-[#8A9E94] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row: copyright */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-[#1E2E24]">
          <p className="font-[family-name:var(--font-jetbrains)] text-[#2A3E30] text-xs tracking-wider">
            © {currentYear} 株式会社AND. All rights reserved.
          </p>
          <div className="flex gap-6 items-center">
            {["プライバシーポリシー", "利用規約"].map((item) => (
              <a
                key={item}
                href="#"
                className="font-[family-name:var(--font-inter)] text-xs text-[#2A3E30] hover:text-[#4A5E54] transition-colors"
              >
                {item}
              </a>
            ))}
            <Link
              href="/cheep"
              className="font-[family-name:var(--font-jetbrains)] text-xs text-[#2A3E30] hover:text-[#34D2A6] transition-colors"
              title="1990年代版ホームページ"
            >
              {"// time-machine ↗"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
