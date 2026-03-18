# 開発ガイド

## コーディング規約

### Astroコンポーネント

- コンポーネントは `src/components/` に配置
- ファイル名はPascalCase（例: `ExperienceItem.astro`）
- propsの型は明示的に定義（インポート or フロントマター内で定義）
- ロジックはフロントマター（`---` 内）に記述、テンプレートはシンプルに保つ

### TypeScript

- 型定義は `src/data/resume.ts` に集約
- `export interface` で型をエクスポートし、コンポーネントからインポート
- `any` 型の使用禁止

### CSS

- コンポーネント固有スタイルはスコープドCSS（`<style>` タグ）
- 共通スタイル変更は `src/styles/global.css` のCSS変数を更新
- ハードコードされた色・サイズ値を避け、CSS変数を参照

## デプロイ

### GitHub Pages（自動デプロイ）

- `.github/workflows/deploy.yml` で `main` ブランチへのプッシュ時に自動デプロイ
- ビルドコマンド: `npm run build`
- 出力先: `dist/`

### astro.config.mjs の設定

```javascript
site: 'https://Aokuma0628.github.io'
base: '/resume'
```

- `base` が `/resume` のため、アセットや内部リンクのパスに注意
- 画像等の静的アセットは `public/` に配置

## 新機能追加の流れ

1. データ変更のみで済む場合 → `src/data/resume.ts` を編集
2. 新セクション追加 → 型定義 → データ → コンポーネント → `index.astro` に配置
3. スタイル変更 → CSS変数の追加/変更は `global.css`、コンポーネント固有は各 `.astro`
