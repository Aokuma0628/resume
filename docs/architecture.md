# アーキテクチャ

## ディレクトリ構成

```
src/
├── data/
│   └── resume.ts          # 全データの一元管理（型定義 + データ）
├── pages/
│   └── index.astro        # エントリーポイント（データを各コンポーネントに配布）
├── layouts/
│   └── BaseLayout.astro   # HTML構造、メタ情報、フォント読み込み
├── components/
│   ├── Header.astro       # プロフィール表示（名前、肩書き、GitHub等）
│   ├── Section.astro      # 共通セクションラッパー（タイトル + スロット）
│   ├── TableOfContents.astro # 目次ナビゲーション
│   ├── HistoryTable.astro # 学歴・職歴の時系列テーブル
│   ├── ExperienceItem.astro  # 企業単位の職務経歴（内部で ProjectItem を使用）
│   ├── ProjectItem.astro  # プロジェクト単位の詳細
│   ├── SkillTag.astro     # スキルカテゴリ + テーブル表示
│   ├── KeyValueTable.astro # 汎用キー・バリューテーブル
│   └── QualificationTable.astro # 資格一覧テーブル
├── styles/
│   └── global.css         # グローバルスタイル、CSS変数定義
public/
└── favicon.svg
```

## データフロー

```
resume.ts（データ定義）
    ↓
index.astro（データ読み込み・配布）
    ↓
各コンポーネント（props経由でデータ受け取り・描画）
```

- `index.astro` が唯一のページ。`resumeData` をインポートし、各コンポーネントにpropsとして渡す
- コンポーネントはデータ表示に専念し、データ取得ロジックを持たない
- 新しいセクション追加時: 型定義 → データ追加 → コンポーネント作成 → `index.astro` に配置

## コンポーネント設計方針

- **単方向データフロー**: `resume.ts` → `index.astro` → 子コンポーネント
- **スロットパターン**: `Section.astro` は `<slot />` で子要素を受け取る共通ラッパー
- **スコープドCSS**: 各 `.astro` ファイル内の `<style>` でスタイルをスコープ化
- **グローバルCSS**: 共通のリセット・変数・基本スタイルは `global.css` に集約
