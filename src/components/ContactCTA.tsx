export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="relative py-40 overflow-hidden"
      aria-labelledby="contact-heading"
    >
      {/* Full-bleed gradient background */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse 70% 60% at 30% 50%, rgba(52, 210, 166, 0.14) 0%, transparent 70%),
            radial-gradient(ellipse 50% 50% at 80% 30%, rgba(245, 166, 35, 0.06) 0%, transparent 60%),
            linear-gradient(160deg, #0D1511 0%, #0A0E0C 50%, #0D1511 100%)
          `,
        }}
      />

      {/* Hex pattern */}
      <div
        className="absolute inset-0 hex-pattern opacity-20"
        aria-hidden="true"
      />

      {/* Top and bottom borders */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#34D2A6]/30 to-transparent" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1E2E24] to-transparent" aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 text-center">
        {/* Label */}
        <div className="mb-8">
          <span className="font-[family-name:var(--font-jetbrains)] text-[#34D2A6] text-xs tracking-[0.25em] uppercase">
            &lt;contact /&gt;
          </span>
        </div>

        {/* Headline */}
        <h2
          id="contact-heading"
          className="font-[family-name:var(--font-zen-kaku)] font-black text-[#F0F4F2] leading-[1.2] mb-8"
          style={{ fontSize: "clamp(2rem, 6vw, 4.5rem)" }}
        >
          次の{" "}
          <span className="text-[#4A5E54]">&#123;</span>
          <span className="text-[#34D2A6]"> できたらいいな </span>
          <span className="text-[#4A5E54]">&#125;</span>
          <br />
          を一緒に。
        </h2>

        <p className="font-[family-name:var(--font-inter)] text-[#8A9E94] max-w-lg mx-auto leading-relaxed mb-12">
          アイデアの段階でもOK。「こんなことできる？」という
          ざっくりした相談から始めましょう。
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="mailto:info@and.it.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#34D2A6] text-[#0A0E0C] font-[family-name:var(--font-inter)] font-medium text-base rounded-sm hover:bg-[#5EEAD4] transition-colors duration-200"
            style={{ boxShadow: "0 0 40px rgba(52, 210, 166, 0.2)" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="2" y="4" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M2 6l6 4 6-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            メールで相談する
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 border border-[#2A3E30] text-[#8A9E94] font-[family-name:var(--font-inter)] text-base rounded-sm hover:border-[#34D2A6] hover:text-[#34D2A6] transition-colors duration-200"
          >
            お問い合わせフォーム
          </a>
        </div>

        {/* Response SLA note */}
        <p className="mt-8 font-[family-name:var(--font-jetbrains)] text-[#2A3E30] text-xs tracking-wider">
          {"// typically respond within 1–2 business days"}
        </p>
      </div>
    </section>
  );
}
