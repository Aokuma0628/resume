# データスキーマ

すべてのデータは `src/data/resume.ts` で管理。型定義とデータが同一ファイルに存在する。

## 型定義一覧

### ResumeData（ルート）

| フィールド | 型 | 説明 |
|---|---|---|
| `profile` | `Profile` | 基本情報 |
| `summary` | `string` | 職務要約 |
| `history` | `HistoryEntry[]` | 学歴・職歴（時系列順） |
| `companyExperiences` | `CompanyExperience[]` | 職務経歴（企業単位） |
| `skills` | `SkillCategory[]` | スキル（カテゴリ単位） |
| `strengths` | `StrengthInterest[]` | 強み・興味 |
| `qualifications` | `Qualification[]` | 資格 |

### Profile

| フィールド | 型 | 説明 |
|---|---|---|
| `name` | `string` | 氏名 |
| `nameEn` | `string` | 英語氏名 |
| `address` | `string` | 居住地 |
| `title` | `string` | 肩書き |
| `github` | `string` | GitHub URL |

### SkillCategory / SkillItem

```typescript
SkillCategory { category: string; items: SkillItem[] }
SkillItem { name: string; experience: string; level: string }
```

### CompanyExperience / Project

```typescript
CompanyExperience { company, period, position: string; projects: Project[] }
Project { name, period, role, teamSize, jobType, description: string; technologies: string[]; responsibilities: string[] }
```

### その他

```typescript
HistoryEntry { date: string; content: string }
StrengthInterest { title: string; content: string }
Qualification { name: string; date: string }
```

## データ更新手順

1. `src/data/resume.ts` の `resumeData` オブジェクトを編集
2. 新しいフィールドが必要な場合は、対応するインターフェースも更新
3. `npm run dev` で表示確認
4. コンポーネント変更は不要（データ駆動のため）

### 新しい企業経歴を追加する場合

`companyExperiences` 配列の先頭に追加（新しい順に表示）。

### 新しいセクションを追加する場合

1. `ResumeData` インターフェースにフィールド追加
2. `resumeData` にデータ追加
3. 表示用コンポーネント作成（`src/components/`）
4. `src/pages/index.astro` にセクション追加
5. `tocItems` 配列に目次項目追加
