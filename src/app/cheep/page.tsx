import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "株式会社ＡＮＤのホームページ",
  description: "株式会社ＡＮＤの公式ホームページです。",
};

const menuItems = [
  { label: "トップ", href: "#top" },
  { label: "事業内容", href: "#service" },
  { label: "会社概要", href: "#company" },
  { label: "自社製品", href: "#product" },
  { label: "ご縁", href: "#en" },
  { label: "管理者", href: "#admin" },
];

export default function CheepPage() {
  return (
    <>
      <style>{`
        body {
          background-color: #d9c8a3 !important;
          background-image:
            url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cg fill='%23a08754' fill-opacity='0.35'%3E%3Ccircle cx='4' cy='4' r='1.5'/%3E%3Ccircle cx='24' cy='14' r='1.5'/%3E%3Ccircle cx='14' cy='24' r='1.5'/%3E%3Ccircle cx='34' cy='34' r='1.5'/%3E%3C/g%3E%3Cg stroke='%23bfa46f' stroke-opacity='0.25' stroke-width='1'%3E%3Cpath d='M0 20h40M20 0v40'/%3E%3C/g%3E%3C/svg%3E") !important;
          background-repeat: repeat !important;
          color: #000000 !important;
        }
        .cheep-root {
          min-height: 100vh;
          color: #000000;
          font-family: "Times New Roman", "ＭＳ Ｐ明朝", "MS PMincho", serif;
          font-size: 14px;
          line-height: 1.5;
          padding: 24px 12px;
        }
        .cheep-root a { color: #0000ee; text-decoration: underline; }
        .cheep-root a:visited { color: #551a8b; }
        .cheep-root a:hover { color: #ee0000; }
        .cheep-root h1 {
          font-size: 22px;
          font-weight: bold;
          margin: 0 0 16px 0;
          font-family: "ＭＳ Ｐゴシック", "MS PGothic", "Times New Roman", sans-serif;
        }
        .cheep-titlebar {
          max-width: 980px;
          margin: 0 auto 0 auto;
          background: linear-gradient(to bottom, #000080, #0000a8);
          color: #ffff00;
          font-family: "ＭＳ Ｐゴシック", "MS PGothic", sans-serif;
          font-size: 12px;
          font-weight: bold;
          padding: 4px 8px;
          border-top: 2px solid #4040c0;
          border-left: 2px solid #4040c0;
          border-right: 2px solid #000040;
          letter-spacing: 0.05em;
        }
        .cheep-frame {
          display: table;
          width: 100%;
          max-width: 980px;
          margin: 0 auto;
          border-collapse: collapse;
          background: #ffffff;
          border: 3px outset #d4d0c8;
          box-shadow: 4px 4px 0 rgba(0,0,0,0.3);
        }
        .cheep-menu {
          display: table-cell;
          width: 150px;
          vertical-align: top;
          padding: 16px 8px;
          border-right: 2px ridge #c0c0c0;
          background-color: #ffffcc;
          background-image:
            url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M0 6h12M6 0v12' stroke='%23eedd88' stroke-width='0.6'/%3E%3C/svg%3E");
          background-repeat: repeat;
        }
        .cheep-menu ul { list-style: none; padding: 0; margin: 0; }
        .cheep-menu li { margin: 0 0 8px 0; padding-left: 4px; }
        .cheep-menu li::before { content: "● "; color: #cc0000; }
        .cheep-main {
          display: table-cell;
          vertical-align: top;
          padding: 16px 24px;
          background-color: #fffff0;
          background-image:
            url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='0.8' fill='%23dcd6b8'/%3E%3C/svg%3E");
          background-repeat: repeat;
        }
        .cheep-marquee {
          display: block;
          width: 100%;
          padding: 4px 0;
          background: #ffff99;
          color: #cc0000;
          font-weight: bold;
          border-top: 1px solid #999;
          border-bottom: 1px solid #999;
        }
        .cheep-news-title {
          color: #cc0000;
          font-weight: bold;
          letter-spacing: 0.1em;
        }
        .cheep-newbadge {
          display: inline-block;
          background: #ff0000;
          color: #ffff00;
          font-size: 11px;
          font-weight: bold;
          padding: 0 4px;
          margin-left: 4px;
          border: 1px solid #cc0000;
        }
        .cheep-counter {
          display: inline-block;
          background: #000000;
          color: #00ff00;
          font-family: "Courier New", monospace;
          font-size: 14px;
          padding: 2px 8px;
          letter-spacing: 0.1em;
          border: 2px inset #c0c0c0;
        }
        .cheep-warning {
          color: #cc0000;
          font-size: 12px;
        }
        .cheep-hr {
          border: none;
          border-top: 2px ridge #c0c0c0;
          margin: 16px 0;
        }
        .cheep-back {
          display: inline-block;
          margin-top: 24px;
          padding: 4px 8px;
          background: #c0c0c0;
          border-top: 2px solid #ffffff;
          border-left: 2px solid #ffffff;
          border-right: 2px solid #808080;
          border-bottom: 2px solid #808080;
          color: #0000ee !important;
          font-size: 12px;
        }
        @media (max-width: 640px) {
          .cheep-frame { display: block; }
          .cheep-menu, .cheep-main { display: block; width: 100%; box-sizing: border-box; }
          .cheep-menu { border-right: none; border-bottom: 2px ridge #c0c0c0; }
        }
      `}</style>

      <div className="cheep-root">
        {/* マーキー風お知らせ */}
        <div className="cheep-marquee">
          <span style={{ paddingLeft: "16px" }}>
            ★★★ ようこそ 株式会社ＡＮＤのホームページへ ★★★
            最終更新日：2025年5月7日 　 訪問ありがとうございます！ ★★★
          </span>
        </div>

        <div className="cheep-titlebar">
          <span style={{ marginRight: "8px" }}>■</span>
          株式会社ＡＮＤのホームページ - Microsoft Internet Explorer
        </div>

        <div className="cheep-frame">
          {/* 左フレーム：メニュー */}
          <nav className="cheep-menu" aria-label="メニュー">
            <div style={{ marginBottom: "12px", textAlign: "center", fontSize: "12px", fontWeight: "bold" }}>
              ＭＥＮＵ
            </div>
            <ul>
              {menuItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>

            <hr className="cheep-hr" />

            <div style={{ fontSize: "11px", textAlign: "center", marginTop: "12px" }}>
              Best viewed
              <br />
              with
              <br />
              Internet Explorer
              <br />
              800x600
            </div>

            <hr className="cheep-hr" />

            <div style={{ fontSize: "11px", textAlign: "center" }}>
              <div style={{ marginBottom: "4px" }}>あなたは</div>
              <div className="cheep-counter">0001234</div>
              <div style={{ marginTop: "4px" }}>人目の訪問者です</div>
            </div>
          </nav>

          {/* 右フレーム：本文 */}
          <main className="cheep-main">
            <h1 id="top">株式会社ＡＮＤのホームページ</h1>

            <div style={{ paddingLeft: "8px" }}>
              <p style={{ margin: "0 0 4px 0" }}>
                株式会社ＡＮＤ（かぶしきがいしゃ あんど）
              </p>
              <p style={{ margin: "0 0 12px 0", fontFamily: '"Times New Roman", serif', fontStyle: "italic" }}>
                AND Inc.
              </p>

              <p style={{ margin: "0 0 4px 0" }}>設立 ：2004年</p>
              <p style={{ margin: "0 0 4px 0" }}>事業 ：システム開発・Webデザイン・UI/UX設計・運用保守</p>
              <p style={{ margin: "0 0 12px 0" }}>
                <a href="#profile">▶ 会社概要を見る</a>
              </p>

              <p style={{ margin: "0 0 4px 0" }}>
                お問い合わせは
                <a href="mailto:info@example.invalid">info@example.invalid</a>
                までメールにてご連絡ください。
              </p>
            </div>

            <hr className="cheep-hr" />

            {/* 所属情報 */}
            <p style={{ margin: "0 0 4px 0" }}>所属 ：</p>
            <div style={{ paddingLeft: "16px" }}>
              <p style={{ margin: "0" }}>株式会社ＡＮＤ</p>
              <p style={{ margin: "0" }}>〒901-2111</p>
              <p style={{ margin: "0" }}>沖縄県浦添市字経塚467番地　サンパレット経塚1-B</p>
              <p style={{ margin: "0" }}>TEL ：098-979-5700</p>
            </div>

            <hr className="cheep-hr" />

            {/* 最新情報 */}
            <p className="cheep-news-title">★★★　最新情報　★★★</p>

            <ul style={{ listStyle: "none", padding: 0, margin: "8px 0" }}>
              <li style={{ marginBottom: "8px" }}>
                ・自社製品「<a href="#hipon">HI!PON!</a>」観光向けデジタルスタンプラリーシステム
                <span className="cheep-newbadge">NEW!</span>
                <br />
                <span style={{ paddingLeft: "16px" }}>2025年 全国展開予定</span>
              </li>
              <li style={{ marginBottom: "8px" }}>
                ・自社製品「<a href="#xmerge">Xmerge</a>」入稿一括管理サービス
                <br />
                <span style={{ paddingLeft: "16px" }}>2025年 アップデート予定</span>
              </li>
              <li style={{ marginBottom: "8px" }}>
                ・<a href="#works">制作実績ページ</a> を更新しました。
                <br />
                <span style={{ paddingLeft: "16px" }}>(2025/05/01)</span>
              </li>
            </ul>

            <hr className="cheep-hr" />

            {/* 注意書き */}
            <div className="cheep-warning">
              <p style={{ margin: "0 0 4px 0" }}>
                当サイトの内容、テキスト、画像等の無断転載・無断使用を固く禁じます。
              </p>
              <p style={{ margin: "0 0 4px 0" }}>
                また、まとめサイト等への引用を厳禁致します。
              </p>
              <p style={{ margin: "0" }}>
                お問い合わせはメールでご連絡をお願い致します。
              </p>
            </div>

            <hr className="cheep-hr" />

            {/* 戻るリンク */}
            <div style={{ textAlign: "center" }}>
              <Link href="/" className="cheep-back">
                ［ 最新版ホームページはこちら ］
              </Link>
            </div>

            <p style={{ marginTop: "32px", textAlign: "center", fontSize: "11px", color: "#666" }}>
              Copyright(c) 2004-2025 AND Inc. All rights reserved.
              <br />
              このページは 株式会社ＡＮＤ 公式ホームページです。
            </p>
          </main>
        </div>
      </div>
    </>
  );
}
