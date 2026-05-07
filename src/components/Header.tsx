"use client";

import { useState, useEffect } from "react";

const navItems = [
  { label: "// service", href: "#service" },
  { label: "// works", href: "#works" },
  { label: "// products", href: "#products" },
  { label: "// studio", href: "#studio" },
  { label: "// contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0E0C]/85 backdrop-blur-xl border-b border-[#1E2E24]"
          : "bg-transparent"
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2 group"
          aria-label="AND — ホームへ"
        >
          <span className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-xs tracking-[0.3em] uppercase opacity-60">
            &lt;
          </span>
          <span
            className="font-[family-name:var(--font-zen-kaku)] font-black text-2xl tracking-tight text-[#F0F4F2] group-hover:text-[#34D2A6] transition-colors duration-200"
            style={{ letterSpacing: "-0.03em" }}
          >
            AND
          </span>
          <span className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-xs tracking-[0.3em] uppercase opacity-60">
            /&gt;
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-8"
          aria-label="メインナビゲーション"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-[family-name:var(--font-jetbrains)] text-xs text-[#8A9E94] hover:text-[#34D2A6] transition-colors duration-200 tracking-wider"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA + language */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            className="font-[family-name:var(--font-jetbrains)] text-xs text-[#4A5E54] hover:text-[#8A9E94] transition-colors"
            aria-label="言語切替（現在: 日本語）"
          >
            JP / EN
          </button>
          <a
            href="#contact"
            className="font-[family-name:var(--font-inter)] text-xs font-medium px-4 py-2 rounded-sm bg-[#34D2A6] text-[#0A0E0C] hover:bg-[#5EEAD4] transition-colors duration-200"
          >
            Start a project
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-5 h-px bg-[#8A9E94] transition-transform duration-200 origin-center ${
              menuOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-[#8A9E94] transition-opacity duration-200 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-[#8A9E94] transition-transform duration-200 origin-center ${
              menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0F1510]/95 backdrop-blur-xl border-b border-[#1E2E24] px-6 pb-6 pt-4">
          <nav className="flex flex-col gap-4" aria-label="モバイルナビゲーション">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-[family-name:var(--font-jetbrains)] text-sm text-[#8A9E94] hover:text-[#34D2A6] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 text-center font-[family-name:var(--font-inter)] text-sm font-medium px-4 py-2.5 rounded-sm bg-[#34D2A6] text-[#0A0E0C]"
            >
              Start a project
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
