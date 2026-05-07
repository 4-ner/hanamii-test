@AGENTS.md

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> **Next.js 16 (App Router)** をベースに `create-next-app` でスキャフォールドしています。`AGENTS.md` の警告どおり、Next.js 16 はトレーニングデータより新しい可能性があるため、APIや規約に迷ったら `node_modules/next/dist/docs/` を参照してください。

## Project Purpose

このリポジトリは、株式会社AND公式サイト（https://www.and.it.com/）の **模擬サイト** をNext.jsで構築し、テスト用ドメイン `hanamii.jp` にデプロイしてユーザー体験を検証するための実験プロジェクトです。

- 参照元（模倣対象）: https://www.and.it.com/
- デプロイ先: `hanamii.jp`（テスト環境）
- 目的: 本番サイト改修前のUX検証・パフォーマンス計測・デザイン検討

本物のAND公式サイトのコピーではなく、構造とUXを再現するための学習・検証用クローンです。クライアント名や本番固有データを含めず、ダミーコンテンツで構成します。

## Tech Stack

- Framework: **Next.js 16 (App Router)** + TypeScript + React 19
- Styling: **Tailwind CSS v4**（`@tailwindcss/postcss` 経由）
- Source layout: `src/` ディレクトリ採用、import alias は `@/*`
- Linter: ESLint 9 (`eslint-config-next`)
- Hosting: **hanamii**（社外ホスティングサービス・GitHub連携で自動デプロイ）
- Package Manager: **pnpm**
- Node: 22 系（hanamii側の対応に応じて調整）

**Vercelは使いません。** Vercel CLI関連の作業も不要です。

## Deployment (hanamii)

hanamiiはGitHubリポジトリと連携し、`main` ブランチへのpushで自動デプロイされる想定です。

1. GitHubにリポジトリをpushする
2. hanamiiダッシュボードでこのリポジトリを連携対象に追加する（初回のみ・人間が手動で実施）
3. 以後は `git push origin main` で自動デプロイ

### Runtime方針

Next.jsのSSR/Server Componentsをそのまま動かす前提（ランタイム実行）でまず構築します。
hanamiiがNode.jsランタイムを提供しない、またはビルド時エラーになる場合のみ、静的書き出しに切り替えます。

静的書き出しに切り替える場合は `next.config.ts` で:

```ts
import type { NextConfig } from 'next'
const nextConfig: NextConfig = { output: 'export', images: { unoptimized: true } }
export default nextConfig
```

`app/api/*` や動的ルートのSSRは使えなくなる点に注意。

## Common Commands

```bash
# 開発サーバー
pnpm dev

# 本番ビルド & ローカル確認
pnpm build
pnpm start

# Lint / Type check
pnpm lint
pnpm exec tsc --noEmit

# デプロイ（hanamii自動連携のため push のみ）
git push origin main
```

単一テストの実行は、テストフレームワーク導入時にこのセクションへ追記すること（テストランナーは未導入）。

## Architecture Notes

and.it.comの構成を観察して再現することが本プロジェクトの中核です。

1. **トップページ構成**: ヒーロー、事業領域、自社製品（HI!PON!、Xmerge）、実績、会社情報、CTA
2. **ルーティング設計**: `src/app/` 配下に `page.tsx` を配置し、`/about`, `/services`, `/works`, `/products`, `/contact` などのセクションを再現
3. **コンポーネント分割**: ヘッダー/フッター/ヒーロー/カード/CTAなどを `src/components/` に小さな単位で配置（200〜400行を目安、800行上限）
4. **画像・アセット**: 本物の素材は使わず、プレースホルダー（`next/image` + ダミー画像、または自作SVG）で代替
5. **コピー（文言）**: 株式会社ANDの実名・実コピーは使ってよいが、クライアント案件名・個人名は伏字または架空名に置き換える

## Deployment Workflow

1. ローカルで `pnpm build` が通ることを確認
2. `git push origin main` でhanamiiへ自動デプロイ
3. `hanamii.jp` で表示を目視確認
4. ランタイムエラーやビルド失敗が起きた場合は静的書き出し（`output: 'export'`）への切替を検討

## Important Constraints

- **クライアント名・案件実名の混入禁止**: 模擬サイトに掲載する「実績」セクションは、ロゴ・社名を架空またはダミーに置き換える
- **本番ドメインへの誤デプロイ禁止**: `and.it.com` への接続情報は本リポジトリに含めない。デプロイ先は常に `hanamii.jp`
- **アセットの直接転載禁止**: AND公式サイトの画像・動画をそのままコピーしない（構造・レイアウトのみ参考にする）
