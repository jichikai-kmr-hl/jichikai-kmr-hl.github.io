# 小室ハイランド自治会 広報サイト

小室ハイランド自治会の公式広報用 Web サイトです。静的 HTML で構成され、[GitHub Pages](https://jichikai-kmr-hl.github.io/) で公開します。

ローカルでは `index.html` をブラウザで開くと、完成イメージをそのまま確認できます。

> **作成の経緯・要件・資産の説明:** 詳細は [`作成記録.md`](./作成記録.md) を参照してください。

## 公開場所

| 用途 | 場所 |
|------|------|
| サイト（正規 URL） | https://jichikai-kmr-hl.github.io/ |
| サイト本体のリポジトリ | https://github.com/jichikai-kmr-hl/jichikai-kmr-hl.github.io （公開ブランチ `github-pages`） |
| 旧 URL の転送専用 | https://github.com/jichikai-kmr-hl/pr-homepage |
| 作業フォルダ | `C:\Users\kabuk\Documents\work\kmr-hl\pr-homepage\` |

旧アドレス `https://jichikai-kmr-hl.github.io/pr-homepage/` は、転送専用リポジトリの GitHub Pages がルートへ飛ばします（HTTP 301 ではなく、meta refresh と JavaScript）。QR や古いブックマークはそのままで使えます。

修正を公開するときは、本体リポジトリの `github-pages` を最新化し、そこから修正ブランチを切って PR を出します。CSV 更新もこの本体リポジトリへ push します。

## フォルダ構成

```
pr-homepage/
├── index.html          … トップ（最新お知らせ・各種情報・広報 タウンタウン・行事予定・生活情報・新情報メール配信登録）
├── news.html           … 過去のお知らせ（年月別）
├── events.html         … 年間行事予定（CSV描画）
├── newsletters.html    … 広報 タウンタウン（年別・見出し概要）
├── handouts.html       … 各種情報（年月別・CSV描画）
├── rules.html          … 規約・規程一覧（メニューからは外し、ファイルは残す）
├── useful.html         … 生活情報（船橋市リンク等）
├── preview/            … 役員会確認用。正式採用後も削除せず残す
├── css/style.css       … 共通デザイン
├── js/                 … お知らせ・行事・広報 タウンタウン・各種情報の描画
├── data/               … CSV（お知らせ・行事・広報 タウンタウン・各種情報）
├── assets/
│   ├── logo.png            … 自治会公式ロゴ（丸・左画像）
│   ├── logo-full.png       … 同ロゴ（切り出し原寸）
│   ├── favicon.ico         … タブ用アイコン（16/32/48）
│   ├── favicon-32.png      … タブ用PNG
│   ├── apple-touch-icon.png … ホーム画面用（180×180）
│   ├── ogp.png             … SNSシェア用（1200×630）
│   ├── hero.jpg            … トップ用アイキャッチ（16:9）
│   ├── hero-square.jpg     … アイキャッチ正方形版（任意）
│   └── qr-mailinglist.png  … 広報ML参加用QR
├── build_content.py        … CSV → js/content-data.js
├── .nojekyll               … GitHub Pages で Jekyll を無効化
├── README.md               … 使い方
└── 作成記録.md             … 要件・経緯・デザイン・更新履歴
```

## ページと要件の対応

| 要件 | ページ |
|------|--------|
| 1. お知らせ（最新最大10件・見出しだけ） | `index.html` |
| 1. 過去お知らせ（年月別） | `news.html` |
| 2. 最新の広報 タウンタウン・見出し | `index.html` / `newsletters.html` |
| 2. 過去の広報 タウンタウン（年別・概要） | `newsletters.html` |
| 3. 各種情報（年月別 PDF） | `handouts.html`（トップは直近最大10件） |
| 4. 生活情報 | `useful.html` |
| 5. 新情報メール配信登録 | `index.html` の登録セクション / `subscribe.html` |
| 6. 年間行事予定 | `events.html`（トップは直近3ヶ月） |

規約・規程の `rules.html` は残していますが、メニュー・トップの導線からは外しています。確認用の `/preview/` も残しています。

広報ML URL: https://groups.google.com/g/jichikaikmrhlpr

## デザインについて

添付ロゴと同じテイストにしています。

- 背景: クリーム系 `#fbf8f1`
- メインカラー: ソフトブルー `#6ba3c8`
- アクセント: 緑・オレンジ（ロゴの丘・手の輪郭に合わせる）
- 大きめの文字・丸いカード・シンプルなナビ（高齢の方向けに見やすく）

## お知らせ・広報 タウンタウン・各種情報・行事予定の更新（HTML 不要）

CSV を編集してビルドするだけです。詳細は [`data/README.md`](./data/README.md)。

```powershell
# リポジトリのルートで
# 1. data/news.csv / newsletters.csv / handouts.csv / events.csv などを編集
# 2. ローカル確認（任意）
python build_content.py
# 3. commit / push → GitHub Actions が content-data.js を自動再生成
```

CSV を push すると [Build content from CSV](.github/workflows/build-content.yml) が動き、`js/content-data.js` を同じブランチへ自動コミットします。

| ファイル | 用途 |
|----------|------|
| `data/news.csv` | お知らせ（日付・タイトル・本文・リンク） |
| `data/newsletters.csv` | 広報 タウンタウン（年月・タイトル・Drive URL・最新フラグ・記事見出し） |
| `data/handouts.csv` | 各種情報（年月・タイトル・Drive URL） |
| `data/events.csv` | 年間行事予定（日時・場所・地図・参考リンク・説明） |
| `data/hero.csv` | キーイメージ（画像名・タイトル・リンクURL） |
| `build_content.py` | CSV → `js/content-data.js` を生成 |
| `js/render.js` | ページへ描画 |
| `js/hero-carousel.js` | トップのキーイメージ・カルーセル |

## 反映前に差し替える箇所

1. **お知らせ・広報 タウンタウン・各種情報・行事予定** → 上記 CSV（HTML は触らない）
2. **規約・規程の Drive リンク** → `rules.html` の各 `href`
3. **お役立ちリンク** → 市サイト改修時は `useful.html` を確認
4. **ロゴ・アイキャッチ** → `assets/logo.png` / `assets/hero.jpg`

## Google Sites への移し方（推奨手順）

Google Sites は HTML のそのまま貼り付けに制限があるため、**見た目と構成を手本に再構築**するのが確実です。

### 1. サイト作成

1. [Google Sites](https://sites.google.com/) を開く
2. 空白のサイトを作成
3. サイト名: **小室ハイランド自治会** など

### 2. ページ構成

次のページを作成します。

| サイトのページ名 | 対応HTML |
|------------------|----------|
| ホーム（トップ） | index.html |
| お知らせ | news.html |
| 行事予定 | events.html |
| 広報紙 | newsletters.html |
| 各種配布物 | handouts.html |
| 規約・規程 | rules.html |
| お役立ち情報 | useful.html |

ナビは「ページ」設定で上記を表示。

### 3. ホームのレイアウト例

上から順に:

1. **見出し** … 「ようこそ、小室ハイランド自治会へ」
2. **テキスト** … 短い紹介文
3. **見出し** … お知らせ
4. **テキスト / リスト** … 最新5件（日付＋タイトル）
5. **ボタン** … 「過去のお知らせ」→ お知らせページ
6. **見出し** … 行事予定
7. **リスト** … 今後の行事（詳細は行事予定ページ）
8. **見出し** … 広報紙
9. **ボタン / リンク** … 最新PDF（Drive）・アーカイブページ
10. **見出し** … 各種配布物
11. **リンク** … 直近の配布PDF・年月別一覧ページ
12. **見出し** … 各種リンク
13. **ボタン** … 規約・規程 / お役立ち情報
14. **見出し** … 広報メーリングリスト
15. **画像** … `assets/qr-mailinglist.png` をアップロード
16. **ボタン** … Google グループ参加 URL

### 4. 色の設定（Sites のテーマ）

- メイン: 青系（`#6ba3c8` 前後）
- 背景: オフホワイト / クリーム
- ボタン: 青またはオレンジ（ML参加ボタン）

### 5. Drive PDF の載せ方

1. Drive で PDF を「リンクを知っている全員が閲覧可」（運用方針に合わせて調整）
2. リンクをコピー
3. Sites の「ボタン」または「テキストリンク」に貼る

### 6. QR 画像

`assets/qr-mailinglist.png` を Sites に画像として挿入。  
再生成する場合の例:

```
https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=https://groups.google.com/g/jichikaikmrhlpr
```

## ローカルでのプレビュー

エクスプローラーで `index.html` をダブルクリックするか、次を実行:

```powershell
Start-Process "C:\Users\kabuk\Documents\work\kmr-hl\pr-homepage\index.html"
```

## 運用のポイント

- **トップは最新情報のみ**（お知らせ最大10件・見出しだけ、各種情報最大10件、広報 タウンタウン最新号、行事直近3ヶ月、生活情報、新情報メール配信登録）
- **過去・詳細は別ページ**（お知らせ年月別、行事予定、広報 タウンタウン年別、各種情報年月別）
- **個人情報は載せない**（行事・市からのお知らせなど公開可能な情報中心）
- 紙配布との併用期間を想定し、サイトは「見に来る人向け」、メールは「届ける手段」として役割分担

## 補足

- この環境から Google アカウントにログインして Sites を直接作成することはできません。HTML を確認したうえで、Sites に手作業で反映してください。
- お知らせのサンプル文面は仮のものです。実運用時は必ず差し替えてください。
