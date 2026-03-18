# スタイルガイド

## CSS変数（デザイントークン）

`src/styles/global.css` の `:root` で定義。

### カラー

| 変数 | 値 | 用途 |
|---|---|---|
| `--color-text` | `#2d3748` | 本文テキスト |
| `--color-heading` | `#1a202c` | 見出し |
| `--color-accent` | `#4a6fa5` | リンク、アクセントカラー |
| `--color-bg` | `#ffffff` | 背景 |
| `--color-section-bg` | `#f7f8fa` | セクション背景 |
| `--color-border` | `#e2e8f0` | ボーダー |
| `--color-tag-bg` | `#edf2f7` | タグ背景 |
| `--color-muted` | `#718096` | 補足テキスト |

### スペーシング

| 変数 | 値 |
|---|---|
| `--space-xs` | `0.25rem` |
| `--space-sm` | `0.5rem` |
| `--space-md` | `1rem` |
| `--space-lg` | `1.5rem` |
| `--space-xl` | `2rem` |
| `--space-2xl` | `3rem` |

### その他

| 変数 | 値 | 用途 |
|---|---|---|
| `--font-family` | `'Noto Sans JP', sans-serif` | フォント |
| `--line-height` | `1.8` | 行間 |
| `--max-width` | `720px` | コンテンツ最大幅 |

## スタイリングルール

- **ハードコードされた色・サイズは使わない**。必ずCSS変数を使用
- **グローバルスタイル**: リセット、基本要素（`body`, `h1`-`h4`, `a`）は `global.css`
- **コンポーネントスタイル**: 各 `.astro` ファイル内の `<style>` タグでスコープ化
- **レスポンシブ**: `--max-width: 720px` でコンテンツ幅を制限。印刷・A4を意識したレイアウト
- **フォントサイズ**: `rem` 単位を使用。基準は `16px`
