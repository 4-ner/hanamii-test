import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const zenKaku = Zen_Kaku_Gothic_New({
  variable: "--font-zen-kaku",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AND — できたらいいな♪ を、ANDする。",
  description:
    "株式会社ANDはシステム開発・UI/UX設計・グラフィックデザイン・運用保守を手がける沖縄発のデジタルスタジオです。HI!PON!・Xmergeを展開。",
  keywords: ["システム開発", "Web制作", "UI/UX", "沖縄", "AND", "HI!PON!", "Xmerge"],
  openGraph: {
    title: "AND — できたらいいな♪ を、ANDする。",
    description: "沖縄発のデジタルスタジオ。人と技術と発想をANDする。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${jetbrainsMono.variable} ${zenKaku.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#0A0E0C] text-[#F0F4F2] antialiased">
        {children}
      </body>
    </html>
  );
}
