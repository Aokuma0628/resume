# resume

Astro製の職務経歴書サイト。

## セットアップ

```bash
npm install
npm run dev    # 開発サーバー起動（http://localhost:4321/resume）
npm run build  # 本番ビルド
```

## データの更新方法

すべてのレジュメデータは `src/data/resume.ts` で管理しています。コンポーネントの編集は不要で、このファイルを書き換えるだけで内容が反映されます。

### 基本情報（profile）

```typescript
profile: {
  name: '氏名',
  nameEn: 'Name in English',
  birthday: '1993年4月1日',
  address: '東京都',
  title: '肩書き',
  email: 'your@email.com',
  github: 'github.com/yourname',
},
```

### 職務要約（summary）

```typescript
summary: '経歴の要約テキスト。1〜3文程度で簡潔に記載。',
```

### 学歴・職歴（history）

時系列順に `{ date, content }` を配列で記載します。

```typescript
history: [
  { date: '2012年4月', content: '○○大学 △△学部 入学' },
  { date: '2016年3月', content: '○○大学 △△学部 卒業' },
  { date: '2016年4月', content: '株式会社□□ 入社' },
],
```

### 職務経歴（companyExperiences）

企業単位 > プロジェクト単位の階層構造です。

```typescript
companyExperiences: [
  {
    company: '企業名',
    period: '2019年1月 〜 現在',
    position: '肩書き',
    projects: [
      {
        name: 'プロジェクト名',
        period: '2022年4月 〜 現在',
        role: '役割（例: テックリード）',
        jobType: '職種（例: バックエンド開発 / 設計）',
        description: 'プロジェクトの概要説明',
        technologies: ['Go', 'AWS', 'Docker'],
        responsibilities: [
          '担当業務1',
          '担当業務2',
        ],
      },
    ],
  },
],
```

### 技術スタック（skills）

カテゴリごとにスキルをタグ形式で表示します。

```typescript
skills: [
  {
    category: 'バックエンド',
    items: ['Go', 'Python', 'PostgreSQL'],
  },
],
```

### 強み・興味（strengths）

タイトルと説明文のペアで記載します。

```typescript
strengths: [
  {
    title: '強みのタイトル',
    content: '強みの説明文。',
  },
],
```
