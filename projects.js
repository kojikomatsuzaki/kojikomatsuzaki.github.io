/* 01. プロジェクト正本
 * 名前・説明・リンク・確認済みのmainブランチ最新コミットと利用条件を管理します。
 * 更新手順は README.md を参照してください。
 */
const projects = [
  { name: '茨城県高等学校在学動態・進路統計データベース', repo: 'ibaraki-high-school-statistics', status: '独自集計', featured: true, featuredOrder: 1, caption: '茨城県の高校の入学・在学動態・卒業後の進路を、出典を確認しながら年度別・学校別・地域別に探せるデータベース。', page: 'https://kojikomatsuzaki.github.io/ibaraki-high-school-statistics/', latestCommitAt: '2026-12-23T11:36:17Z', latestCommitSha: '24e95c34fe3e861b00601fc88341a1f21c452af2', license: 'データ CC BY 4.0／Webコード GPL-3.0-only（適用範囲あり）', readme: true },
  { name: '新荘音頭 デジタルアーカイブ', repo: 'shinso-ondo', status: '公式公開', featured: true, caption: '新荘音頭の音源、歌詞、楽譜、パンフレット、メタデータを保存・公開するデジタルアーカイブ。', page: 'https://kojikomatsuzaki.github.io/shinso-ondo/', latestCommitAt: '2026-07-30T04:15:49Z', latestCommitSha: '9c0df9cc3d39a3b218d6ddd0baa2ff9bedd37423', license: 'CC BY-NC-SA 4.0', readme: true },
  { name: '茨城県 風景印地図', repo: 'ibaraki-fukeiin-map', caption: '茨城県の風景印を地図と検索から探せるWebアプリ。', page: 'https://kojikomatsuzaki.github.io/ibaraki-fukeiin-map/', latestCommitAt: '2026-10-07T16:57:52Z', latestCommitSha: '7ea503240acc7332c06fa4e9d782eedab3303ebf', license: 'MIT / CC BY 4.0（適用範囲あり）', readme: true },
  { name: '那珂市刊行物目次データ', repo: 'naka-city-publications', caption: '那珂市史などの目次を階層構造のまま整理したデータセット。', page: 'https://kojikomatsuzaki.github.io/naka-city-publications/', latestCommitAt: '2026-08-31T13:58:38Z', latestCommitSha: 'eed39d9e39778cb9f4be2577a68cf22d3f88b6ad', license: '未確定・README参照', readme: true },
  { name: '日立市天気相談所 観測データ', repo: 'hitachi-weather-data', status: '非公式アーカイブ', featured: true, caption: '日立市内7観測所の気象観測データを整理・保存するデジタルアーカイブ。最古1953年から2025年までの観測値を、観測所・日時から閲覧できます（収録期間は観測所ごとに異なり、一部の年は保留中）。', page: 'https://kojikomatsuzaki.github.io/hitachi-weather-data/', latestCommitAt: '2026-12-29T14:45:37Z', latestCommitSha: '8c33dcf68c74f9af94d20fdf54f84da94850717f', license: '明示なし・再利用条件は要確認', readme: true },
  { name: '茨城県の気象データ（α版）', repo: 'ibaraki-weather-data', caption: '茨城県に関する気象データを整理・公開する試験版。現在は開発・検証中です。', page: 'https://kojikomatsuzaki.github.io/ibaraki-weather-data/', latestCommitAt: '2026-12-26T09:48:00Z', latestCommitSha: 'fa8440ddcae961e495b060e066ffd464a0a356d2', license: '明示なし・再利用条件は要確認', readme: true },
  { name: 'オープン二次データベース', repo: 'open-secondary-data', caption: '公開情報を出典へたどれる二次データとして整理する基盤。現在の収録データ：文部科学省の学校コード（全国を対象）。', page: 'https://kojikomatsuzaki.github.io/open-secondary-data/', latestCommitAt: '2026-10-10T18:31:22Z', latestCommitSha: '68953ad84121bd8e43d71b141507c40085b78d78', license: 'データセット・出典ごとの条件', readme: true },
  { name: 'Interval Timer Ver. 0.2', repo: 'interval-timer', status: '作者公式', featured: true, caption: '運動と休憩を大きな時計と通知音で切り替える、投影向けのインターバルタイマー。自分の音源もブラウザ内だけで使えます。', page: 'https://kojikomatsuzaki.github.io/interval-timer/', latestCommitAt: '2026-10-09T15:38:59Z', latestCommitSha: 'a9d0f044e12dfd789195784ebf7149997dd710bf', license: '明示なし・README参照（標準音源はプログラム生成）', readme: true },
  { name: 'Screenshot Stitcher', repo: 'screenshot-stitcher', caption: 'ブラウザだけでスクリーンショットをつなぎ、PNGを書き出すツール。', page: 'https://kojikomatsuzaki.github.io/screenshot-stitcher/', latestCommitAt: '2026-09-12T11:28:18Z', latestCommitSha: '22da020b8e89acf1cb2b6c88dbeba33ab4d602f1', license: '明示なし・再利用条件は要確認', readme: true },
  { name: 'Grants for Primary Education', repo: 'grants-for-primary-education', caption: '初等教育や地域教育活動が活用できるグラント情報を整理・公開。', latestCommitAt: '2026-09-15T01:54:51Z', latestCommitSha: '440ae0ad7bd6253aaa87996c89473299cb431ae9', license: '明示なし・再利用条件は要確認', readme: true },
  { name: 'DIY Tea', repo: 'diytea', caption: '気軽にお茶をハンドメイドするための記録と資料。', page: 'https://kojikomatsuzaki.github.io/diytea/', latestCommitAt: '2026-06-07T16:24:19Z', latestCommitSha: '91d28fb4af5c3a4cab3b971b86aeac5ee7dd71c8', license: 'GPL-3.0', readme: true },
  { name: 'English Slot', repo: 'english-slot', caption: '日本の中学生向けの英語学習スロットマシン。', page: 'https://kojikomatsuzaki.github.io/english-slot/', latestCommitAt: '2026-07-21T16:15:03Z', latestCommitSha: 'a6bc2eaa4097b470408de9e2875bc3e7d1269a10', license: '明示なし・再利用条件は要確認', readme: true },
  { name: 'Exercises', repo: 'exercises', caption: '練習用のリポジトリ。現在はファイル未登録です。', latestCommitAt: null, latestCommitSha: null, license: '明示なし・再利用条件は要確認', readme: false },
  { name: '茨城県公立図書館データベース', repo: 'ibaraki-public-libraries', caption: '茨城県内44市町村の公立図書館・分館・公民館図書室など100拠点を、一次資料と照合しながら整理するデータベース。', page: 'https://kojikomatsuzaki.github.io/ibaraki-public-libraries/', latestCommitAt: '2026-10-15T15:12:18Z', latestCommitSha: '51749cf169fc423c3687174a17ddae5b2e90048d', license: 'データ・解説・メタデータ CC BY 4.0／コード MIT', readme: true },
  { name: 'NDLOCR-Lite GitHub Actions Workflow', repo: 'ndlocr-lite', caption: '国立国会図書館のNDLOCR-LiteをGitHub Actionsで実行する独立したOCR基盤。原画像・OCR出力を改変せず、来歴情報とともに扱います。', latestCommitAt: '2026-10-18T10:30:10Z', latestCommitSha: 'ddc6924c8096182ec5778915701059f61daa4d2e', license: '独自コード・説明文 MIT／NDLOCR-Lite本体 CC BY 4.0（別途条件あり）', readme: true },
  { name: '開発規約 / Development Standards', repo: 'development-standards', caption: '人間とAIが協働する開発の共通規約。可読性、正本管理、長期保守性、承認と責任の明確化を定めます。', page: 'https://kojikomatsuzaki.github.io/development-standards/', latestCommitAt: '2026-10-25T22:33:41Z', latestCommitSha: '945adc92f9e3bd41b7cd89d61948343470ea6bcc', license: '未決定・README参照', readme: true },
  { name: '知識創造環境 / Knowledge Creation Environment', repo: 'knowledge-creation-environment', caption: '人間とAIが協働して知識を創造する環境の共通仕様、命名ポリシー、開発規約、設計判断を共有します。', latestCommitAt: '2026-12-05T01:31:45Z', latestCommitSha: 'c17fe17f73ae16a96bf744f2028fdb4f29459cc1', license: '未決定・README参照', readme: true },
  { name: 'グミっと四択クイズ！', repo: 'multiple-choice-quiz', status: '作者公式', featured: true, caption: 'iPhone 16 Pro の縦持ち・片手操作に合わせて設計した四択クイズ Web ゲーム。10ジャンル・YAML正本管理で、10問チャレンジやサバイバルをブラウザから遊べます。', page: 'https://kojikomatsuzaki.github.io/multiple-choice-quiz/', latestCommitAt: '2027-01-01T03:08:33Z', latestCommitSha: 'b6b5979d0cec197095329315ef9941d3accc6475', license: '未決定・README参照', readme: true }
];

/* 公開リポジトリの件数に外部サイトを含めないため、別に管理します。 */
const externalPages = [
  {
    name: '茨城県立高校入試｜得点分布と統計用語集',
    status: '独自集計',
    featuredOrder: 2,
    linkLabel: '公開ページを見る（ChatGPT Sitesに移動）',
    caption: '2022～2026年の5教科の得点分布を比較できます。統計用語は図と計算例で解説しています。',
    page: 'https://ibaraki-score-atlas.kojikomatsuzaki.chatgpt.site/'
  }
];
