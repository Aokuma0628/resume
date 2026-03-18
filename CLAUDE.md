# CLAUDE.md - プロジェクト指示書

## プロジェクト概要

Astro製の職務経歴書サイト。GitHub Pagesにデプロイ。
データは `src/data/resume.ts` に一元管理し、コンポーネントはデータ駆動で描画する。

- **技術スタック**: Astro 5.x / TypeScript / CSS（フレームワークなし）
- **デプロイ先**: GitHub Pages (`https://Aokuma0628.github.io/resume`)
- **パッケージマネージャ**: npm

## 詳細ドキュメント

| ドキュメント | 内容 |
|---|---|
| [docs/architecture.md](docs/architecture.md) | ディレクトリ構成、コンポーネント設計、データフロー |
| [docs/data-schema.md](docs/data-schema.md) | `resume.ts` の型定義、データ追加・更新手順 |
| [docs/styling.md](docs/styling.md) | CSS変数一覧、デザイントークン、レイアウトルール |
| [docs/development.md](docs/development.md) | コーディング規約、Astroパターン、デプロイフロー |

## 重要な制約

- コンポーネントの編集は最小限に。データ変更は `src/data/resume.ts` のみで完結させる
- CSSフレームワーク不使用。`global.css` のCSS変数でデザイン統一
- `base: '/resume'` 設定あり。リンクやアセットパスに注意
