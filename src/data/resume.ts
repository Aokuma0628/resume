export interface Profile {
  name: string;
  nameEn: string;
  address: string;
  title: string;
  github: string;
}

export interface SkillItem {
  name: string;
  experience: string;
  level: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface HistoryEntry {
  date: string;
  content: string;
}

export interface Project {
  name: string;
  period: string;
  role: string;
  jobType: string;
  description: string;
  technologies: string[];
  responsibilities: string[];
}

export interface CompanyExperience {
  company: string;
  period: string;
  position: string;
  projects: Project[];
}

export interface StrengthInterest {
  title: string;
  content: string;
}

export interface Qualification {
  name: string;
  date: string;
}

export interface ResumeData {
  profile: Profile;
  summary: string;
  history: HistoryEntry[];
  companyExperiences: CompanyExperience[];
  skills: SkillCategory[];
  strengths: StrengthInterest[];
  qualifications: Qualification[];
}

export const resumeData: ResumeData = {
  profile: {
    name: '西村 武',
    nameEn: 'Takeru Nishimura',
    address: '京都府',
    title: 'バックエンドエンジニア / PM / EM',
    github: 'https://github.com/Aokuma0628',
  },

  summary:
    '株式会社80&Companyに入社後、Webアプリ開発に従事し、要件定義から設計、実装、運用まで幅広く担当してきました。近年は上流工程にも携わり、顧客との要件調整や技術選定を行いながら、PM/PLとして複数案件を主導しています。また、4～10名規模のチームで進行管理やレビューを行い、開発体制の最適化に貢献しました。ECレンタル、人材紹介、AI研究開発など幅広いプロジェクトをリードしてきました。現在は7人のチームリーダー兼エンジニアリングマネージャーとして、技術とマネジメントの両面からチームと事業の成長に貢献しています。',

  history: [
    { date: '2015年4月', content: '広島大学 理学部物理学科 入学' },
    { date: '2019年3月', content: '広島大学 理学部物理学科 卒業' },
    { date: '2019年4月', content: '株式会社日新システムズ 入社' },
    { date: '2022年7月', content: '株式会社日新システムズ 退社' },
    { date: '2023年1月', content: '株式会社80&Company 入社' },
  ],

  companyExperiences: [
    {
      company: '株式会社80&Company',
      period: '2023年1月 〜 現在',
      position: 'チームリーダー / エンジニアリングマネージャー',
      projects: [
        {
          name: 'チームリーダー・エンジニアリングマネージャー',
          period: '2025年1月 〜 現在',
          role: 'チームリーダー・EM',
          jobType: 'マネジメント',
          description:
            '開発チーム7人（業務委託2人含む）のチームリーダー兼エンジニアリングマネージャーとして、メンバーマネジメントと組織運営を担当。隔週での1on1実施、半期ごとのサブ評価、CTOとの組織戦略協議を通じて、チーム体制の最適化とメンバーのキャリア支援を推進。',
          technologies: [],
          responsibilities: [
            '隔週での1on1実施（キャリア相談、目標設定、悩み相談）',
            '半期ごとのサブ評価・フィードバック',
            'CTOとの組織戦略・方針協議（チーム体制、キャリアパス・評価制度、リソース配分）',
            'チーム内コミュニケーション活性化施策・ナレッジ共有の推進',
            '組織課題の抽出・改善提案・リソース管理',
            '技術ツールのアカウント管理・権限設定（GitHub、Notion、Linear、AWS、Vercel）',
          ],
        },
        {
          name: 'レンタル服飾ECサイト 新規開発',
          period: '2025年7月 〜 現在',
          role: '開発リーダー',
          jobType: '開発リーダー / バックエンド開発 / インフラ構築',
          description:
            'BtoC向けレンタルECサイトの新規PoC開発プロジェクト。開発リーダーとして要件定義から参画し、技術選定・アーキテクチャ設計を主導しながら、配送管理・WMS連携機能の実装とインフラ構築を担当。10名チームの進行管理を行い、プロジェクトの遅延防止と開発効率向上を実現。',
          technologies: ['Next.js', 'Laravel', 'AWS', 'GCP', 'GitHub Container Registry', 'Notion', 'dbdocs'],
          responsibilities: [
            'スケジュール・タスク・人員管理、社内MTGのファシリテーション',
            'PoCとしての技術選定・システム全体のアーキテクチャ設計',
            '開発環境の構築・外部インフラ構築業者との連携・自動デプロイ環境の整備',
            '配送管理機能の実装',
            'WMS連携の実装（API仕様調整、エラーハンドリング）',
            'コードレビュー・テスト戦略の策定・メンバー育成',
          ],
        },
        {
          name: 'AI研究開発プロジェクト',
          period: '2025年3月 〜 現在',
          role: 'PM',
          jobType: 'PM / 技術選定 / アーキテクチャ設計',
          description:
            'AI案件受注のための先行研究開発として、BtoB向けRAGシステムのPoC開発をPMとして主導。技術選定から要件定義、アーキテクチャ設計、デモ環境構築まで全体を担当し、CTOと協議しながら方針を決定。Dify・Qdrantを活用したRAGシステムを実現し、2社へのデモ実施から1件の案件獲得に貢献。',
          technologies: ['Next.js', 'Fastify', 'AWS Lightsail', 'GitHub Container Registry', 'Dify', 'Qdrant', 'OpenAI'],
          responsibilities: [
            '人員・コスト・タスク・スケジュール管理、CTOとの方針協議',
            'RAG技術・ベクトルデータベース調査、LLM（OpenAI/Gemini）選定',
            'RAGシステム全体のアーキテクチャ設計（Dify・Qdrant活用）',
            '画面イメージの作成・UI/UX設計',
            '営業先向けデモ環境構築・運用保守',
            'コードレビュー・試験書レビュー・オフショアへのタスク指示',
          ],
        },
        {
          name: '入退室管理アプリ 追加開発・保守',
          period: '2025年4月 〜 現在',
          role: 'PM',
          jobType: 'PM / 要件定義 / 品質管理',
          description:
            'QRコードベースで複数拠点管理が可能な入退室管理アプリの追加開発及び保守運用プロジェクト。PMとして見積・要件定義から設計、品質管理、クライアント折衝までプロジェクト全体をリード。マルチテナント機能の実装により複数企業の同時運用を実現し、管理画面のUI/UX改善によって操作性を向上。',
          technologies: ['Next.js', 'Laravel', 'AWS', 'Notion', 'Linear', 'dbdocs'],
          responsibilities: [
            '追加開発の見積作業・要件定義',
            'スケジュール・タスク・人員・コスト管理、クライアント折衝・問い合わせ対応',
            'マルチテナント機能の設計・実装、管理画面のUI/UX改善',
            'バグ修正・運用サポート・仕様変更対応・インフラ対応',
            '仕様書作成・コードレビュー・試験書レビュー',
          ],
        },
        {
          name: '人材紹介プラットフォーム 保守・追加開発・引継',
          period: '2024年12月 〜 2025年3月',
          role: 'PM',
          jobType: 'PM / 品質管理 / 引継',
          description:
            '人材紹介プラットフォームの保守運用と追加開発を並行実施し、最終的に別会社へ引き継ぐプロジェクト。PMとして見積から要件定義、設計、品質管理、引継まで全工程を担当。追加開発では求人管理機能、応募・選考フロー、分析・レポート機能を実装し、1〜2ヶ月かけて別会社への引継を完了。',
          technologies: ['Next.js', 'Laravel', 'AWS', 'Notion', 'Linear', 'dbdocs'],
          responsibilities: [
            '追加開発の見積作業・要件定義、スケジュール・タスク・人員・コスト管理',
            'クライアント折衝・窓口対応',
            '求人管理機能の拡張、応募・選考フロー関連機能の実装、分析・レポート機能の開発',
            'バグ修正・運用サポート・仕様変更対応',
            '仕様書作成・コードレビュー・試験書レビュー',
            '引継資料の作成、開発環境・インフラの引継、運用手順の整備、引継先との窓口対応',
          ],
        },
        {
          name: 'ECレンタルサイト 保守・追加開発',
          period: '2023年10月 〜 2024年5月',
          role: 'プロジェクトリーダー・バックエンドエンジニア',
          jobType: 'PL / バックエンド開発 / マネジメント',
          description:
            'リプレース後のECレンタルサイトにおける保守運用と追加開発を並行実施。プロジェクトリーダーとしてチームマネジメント、スケジュール管理、クライアント折衝、メンバー育成を担当し、初めてのリーダー経験としてマネジメントスキルを習得。',
          technologies: ['Next.js', 'Laravel', 'AWS', 'Notion', 'Linear', 'dbdocs', 'OpenAPI'],
          responsibilities: [
            'スプリント計画・タスク管理、メンバーへの進捗管理・工数見積もり',
            'クライアント折衝・要件調整・問い合わせ対応',
            'メンバー育成・技術指導・コードレビュー・品質管理',
            'ポイント機能・クーポン機能の設計（複雑な計算ロジック、併用ルール、期限管理）',
            '受注フロー改善、管理画面機能拡張、在庫引当ロジックの改善',
            'DBクエリ最適化（N+1問題解消、インデックス追加）、APIレスポンス速度改善',
            '決済事業者との技術調整・対応',
          ],
        },
        {
          name: '人材紹介プラットフォーム 新規開発',
          period: '2023年10月 〜 2023年12月',
          role: 'QAエンジニア・バックエンドエンジニア',
          jobType: 'QA / コードレビュー / 品質改善',
          description:
            '紹介企業、求人企業、求職者の3者が関わる人材紹介プラットフォームの新規開発。リリース遅延・品質問題・技術的負債が複合的に発生した炎上案件の立て直し支援として参画。コードレビューによる品質改善、テスト業務の実施、QAエンジニア育成を担当し、リリースに向けた品質向上に貢献。',
          technologies: ['Next.js', 'Laravel', 'AWS', 'Notion', 'dbdocs'],
          responsibilities: [
            'コードレビューによる品質改善（N+1問題、設計・アーキテクチャ問題の指摘）',
            'ビジネスロジックの誤り検出・修正',
            'シナリオテストの設計・実施、バグ検出・報告',
            'QAエンジニア（ジュニア）の育成（テスト設計手法の指導、品質管理の教育）',
            '仕様書の作成・整備',
          ],
        },
        {
          name: 'ECレンタルサイト リプレース',
          period: '2023年3月 〜 2023年9月',
          role: 'バックエンドエンジニア',
          jobType: 'バックエンド開発 / 要件定義 / 業務改善',
          description:
            '既存ECレンタルサイトを刷新するリプレースプロジェクト。要件定義フェーズから参画し、バックエンド全体の約40%を担当。受注・決済機能を中心に顧客折衝、決済事業者との調整を主体的に実施し、業務改善MTGを主催して開発プロセス改善を推進。数万件規模のデータ移行を段階的に実施し、予定通りリリースを成功。',
          technologies: ['Next.js', 'Laravel', 'AWS', 'Backlog', 'Zenhub', 'OpenAPI'],
          responsibilities: [
            '受注・決済機能の要件定義から実装（与信処理、仮売上・実売上、返金処理、決済ステータス管理）',
            'トランザクション管理の実装（決済と在庫確保の整合性保証、ロールバック処理）',
            '運用を考慮した設計・実装（ログ設計、監視、アラート、エラーハンドリング）',
            '決済事業者との技術調整、顧客折衝・要件ヒアリング',
            '業務改善MTGの主催（コードレビュープロセス改善、ドキュメント整備、品質向上施策）',
            'オフショア・業務委託へのタスク指示・レビュー',
          ],
        },
        {
          name: 'カフェインレス飲料ECサイト 新規開発',
          period: '2023年1月 〜 2023年3月',
          role: 'バックエンドエンジニア',
          jobType: 'バックエンド開発',
          description:
            '妊婦や子育て中の母親を対象としたカフェインレス飲料販売の新規ECサイト構築プロジェクト。サブスクリプション販売と都度購入の両方に対応した決済システムを実装。Stripe決済連携やLINE通知機能などの外部API連携を中心に担当。',
          technologies: ['Next.js', 'Laravel', 'AWS', 'Stripe', 'LINE Messaging API', 'Backlog', 'Zenhub', 'OpenAPI'],
          responsibilities: [
            '機能仕様書・DB設計書の作成（受注、決済、通知機能の詳細設計）',
            'Stripe決済APIの実装（サブスクリプション課金・都度購入対応、エラーハンドリング・ロールバック処理）',
            'LINE Messaging APIを活用した通知機能の実装（セグメント別配信、チャンク処理による大量配信）',
            'その他バックエンド機能の実装',
            '結合試験書の作成及び試験実施',
          ],
        },
      ],
    },
    {
      company: '株式会社日新システムズ',
      period: '2019年4月 〜 2022年7月',
      position: 'エンジニア',
      projects: [
        {
          name: 'エネルギー事業会社 監視・制御システムの機能改善',
          period: '2022年4月 〜 2022年7月',
          role: 'エンジニア',
          jobType: '設計 / 実装 / 試験',
          description:
            '商用化監視・制御システムにおける、前年度実証結果を踏まえた管理画面不具合修正、制御ロジック改修、追加機能に対応した試験書作成および試験を担当。運用段階で求められる安定性・機能性向上に貢献。',
          technologies: ['C', 'PHP', 'HTML', 'CentOS', 'PostgreSQL'],
          responsibilities: [
            '管理画面の不具合修正',
            '制御ロジックの改修',
            '追加機能に対応した試験書作成および試験実施',
          ],
        },
        {
          name: 'EV充電器システム開発の機能追加',
          period: '2022年1月 〜 2022年3月',
          role: '主担当',
          jobType: '設計 / 実装 / 試験',
          description:
            'EV充電システムにおける、顧客調整を含む充電ロジック設計・実装の主担当。追加機能の試験書作成・不具合改修まで一連対応を行い、安定した充電制御の実現とシステム品質向上に貢献。',
          technologies: ['C', 'PHP', 'HTML', 'ThreadX', 'NetX'],
          responsibilities: [
            '顧客調整を含む充電ロジックの設計・実装',
            '追加機能の試験書作成・不具合改修',
            '設計から結合試験までの一貫対応',
          ],
        },
        {
          name: '電力会社 実証実験の監視・制御システム新規開発',
          period: '2021年10月 〜 2022年1月',
          role: '主担当',
          jobType: '要件定義 / 設計 / 実装 / 試験',
          description:
            '要件定義から実装・試験までを一貫担当し、顧客調整を伴う監視・制御システム全体の設計・機能開発を主導。複数機器との通信処理・制御ロジック・監視画面実装を通じて、実証実験に必要な品質確保と安定動作を実現。',
          technologies: ['C', 'PHP', 'HTML', 'Debian', 'Apache'],
          responsibilities: [
            '要件定義から実装・試験までの一貫担当',
            '顧客調整を伴うシステム全体の設計・機能開発',
            '複数機器との通信処理・制御ロジック・監視画面の実装',
          ],
        },
      ],
    },
  ],

  skills: [
    {
      category: '業務',
      items: [
        { name: 'プロジェクト管理', experience: '1年', level: '中規模のPJ推進が可能' },
        { name: '要件定義', experience: '3年', level: '中規模PJの仕様策定が可能' },
        { name: '基本設計', experience: '4年', level: '主にバックエンド領域で最適な設計・指示・レビューが可能' },
        { name: '詳細設計', experience: '4年', level: '主にバックエンド領域で最適な設計・指示・レビューが可能' },
        { name: '実装', experience: '5年以上', level: '主にバックエンド領域で最適な実装・指示・レビューが可能' },
        { name: 'テスト', experience: '5年以上', level: '基本的な設計・実施・管理が可能' },
        { name: '研究開発', experience: '1年未満', level: '小規模PJの開発推進が可能' },
        { name: 'DB設計・構築・運用', experience: '4年', level: '基本的な設計・構築が可能' },
        { name: 'サーバ設計・構築・運用', experience: '2年', level: '基本的な設計・構築が可能' },
        { name: 'ネットワーク設計・構築・運用', experience: '2年', level: '基本的な設計・構築が可能' },
        { name: 'メンバーマネジメント', experience: '1年', level: '数名規模のチーム管理が可能' },
      ],
    },
    {
      category: 'OS',
      items: [
        { name: 'Windows', experience: '5年以上', level: '業務環境での運用が可能' },
        { name: 'MacOS', experience: '3年', level: '業務環境での運用が可能' },
        { name: 'Linux', experience: '5年以上', level: '基本的な設計・構築・運用が可能' },
        { name: 'RTOS', experience: '1年未満', level: '簡易的な保守が可能' },
      ],
    },
    {
      category: '言語',
      items: [
        { name: 'C', experience: '3年', level: '最適なコード記述・指示・レビューが可能' },
        { name: 'PHP', experience: '5年以上', level: '最適なコード記述・指示・レビューが可能' },
        { name: 'Python', experience: '1年未満', level: '簡易なコード記述が可能' },
        { name: 'JavaScript', experience: '4年', level: '基本的なコード記述・指示・レビューが可能' },
        { name: 'TypeScript', experience: '3年', level: '基本的なコード記述・指示・レビューが可能' },
        { name: 'HTML', experience: '4年', level: '基本的なコード記述が可能' },
        { name: 'Shellscript', experience: '4年', level: '基本的なコード記述が可能' },
        { name: 'SQL', experience: '5年以上', level: '基本的なコード記述・指示・レビューが可能' },
      ],
    },
    {
      category: 'フレームワーク',
      items: [
        { name: 'Laravel', experience: '3年', level: '最適なコード記述・指示・レビューが可能' },
        { name: 'Next.js', experience: '2年', level: '基本的なコード記述が可能' },
        { name: 'Fastify', experience: '1年未満', level: '簡易なコード記述が可能' },
        { name: '独自フレームワーク', experience: '3年', level: '基本的なコード記述が可能' },
      ],
    },
    {
      category: 'ミドルウェア',
      items: [
        { name: 'MySQL', experience: '3年', level: '基本的な設計・構築が可能' },
        { name: 'PostgreSQL', experience: '3年', level: '基本的な設計・構築が可能' },
        { name: 'Apache', experience: '2年', level: '基本的な設計・構築が可能' },
        { name: 'Nginx', experience: '3年', level: '基本的な設計・構築が可能' },
      ],
    },
    {
      category: 'インフラ',
      items: [
        { name: 'AWS', experience: '3年', level: '簡易的な設計・構築、基本的な保守が可能' },
        { name: 'GCP', experience: '1年未満', level: '簡易的な保守が可能' },
        { name: 'Vercel', experience: '1年未満', level: '簡易的な設計・構築、基本的な保守が可能' },
        { name: 'オンプレミス', experience: '3年', level: '簡易的な設計・構築、基本的な保守が可能' },
      ],
    },
  ],

  strengths: [
    {
      title: '一貫したプロジェクトマネジメント',
      content:
        'ECレンタル・人材紹介・AI研究開発など多様なドメインで、要件定義からリリース・引継まで一貫したPMを経験。顧客折衝・決済事業者調整、数万件規模のデータ移行、炎上案件の品質改善など困難な課題を解決しながらプロジェクトを成功に導いてきました。現在も複数案件のPMを兼任し、プロジェクト全体の品質とスケジュール管理を推進しています。',
    },
    {
      title: '技術とマネジメントの両立',
      content:
        'バックエンドエンジニアからPL・PM・EMへとキャリアを積み、EC/人材紹介/AIなど多様な技術領域での実装経験と、業務改善・メンバー育成・1on1によるキャリア支援を両立。技術的課題解決とチームビルディングの両方を推進できます。現在は7人チームのリーダーとして複数案件を推進しています。',
    },
    {
      title: '堅牢なバックエンド開発力',
      content:
        'Laravelを中心にStripe・LINE・WMS等の外部API連携、受注・決済・在庫管理の複雑なビジネスロジック設計、DBクエリ最適化によるパフォーマンス改善を実施。技術選定からインフラ構築まで幅広く対応できます。',
    },
  ],

  qualifications: [
    { name: '普通自動車第一種運転免許', date: '2015年12月' },
    { name: '日商簿記検定 3級', date: '2018年6月' },
    { name: '基本情報技術者試験', date: '2018年11月' },
    { name: '応用情報技術者試験', date: '2023年12月' },
    { name: 'データベーススペシャリスト試験', date: '2024年12月' },
  ],
};
