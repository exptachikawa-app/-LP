# 就労選択支援事業所 EXP立川 公式ランディングページ

立川市の就労選択支援事業所「EXP立川」の公式ランディングページ（LP）のソースコードです。
運営：社会福祉法人SHIP

🔗 **公開URL:** https://exptachikawa-app.github.io/-LP/

---

## プロジェクト概要

2026年1月より支援を開始した「就労選択支援事業所EXP立川」のサービス紹介を目的とした
1ページ構成のランディングページです。
公認心理師による心理面談、独自開発のデジタルアセスメントツール、
就労ガイドブックといった事業所の強みを、利用者・ご家族・支援者に向けて発信します。

- **事業所名:** 就労選択支援事業所 EXP立川
- **運営法人:** 社会福祉法人SHIP
- **所在地:** 〒190-0022 東京都立川市錦町2-1-26 Nビルディング302
- **アクセス:** JR立川駅南口より徒歩約5分
- **支援開始:** 2026年1月（制度創設：令和7年10月）

---

## サイト構成（セクション）

| No | セクション | 内容 |
|----|-----------|------|
| 01 | Hero | キャッチコピー・サービス概要 |
| 02 | About | 就労選択支援とは（制度説明） |
| 03 | Strengths | 3つの強み（心理面談／ガイドブック／デジタルツール） |
| -  | Video Service | ガイドブック解説動画サービス |
| 04 | Case Study | 活用事例（3ケース） |
| 05 | Staff | 支援員紹介 |
| 06 | Flow | ご利用の流れ（6ステップ） |
| 07 | Schedule | 日程の進め方（例：全7日） |
| 08 | Recommend | こんな方におすすめ |
| 09 | FAQ | よくある質問 |
| 10 | Download | 資料ダウンロード（PDF） |
| 11 | Contact | お問い合わせ・地図 |

---

## ディレクトリ構成

```
.
├── index.html              # LP本体
├── css/
│   ├── v3.css              # メインスタイルシート
│   └── v3.min.css          # 圧縮版
├── js/
│   └── v3.js               # メインスクリプト
├── images/                 # 画像・動画・ファビコン等
├── documents/              # ダウンロード用PDF資料
├── robots.txt              # クローラー制御
├── sitemap.xml             # サイトマップ
└── README.md               # 本ファイル
```

---

## 使用技術

- HTML5 / CSS3 / Vanilla JavaScript（フレームワーク不使用）
- Google Fonts（Noto Sans JP / Shippori Mincho B1 / Manrope）
- Google Analytics 4（GA4）によるアクセス解析
- 構造化データ（JSON-LD：WebSite / Organization）
- ホスティング：GitHub Pages

---

## SEO・解析

- `title` / `meta description` / OGP / Twitter Card 設定済み
- 構造化データで事業所情報・サイト名を明示
- `sitemap.xml`・`robots.txt` 設置済み
- Google Search Console 所有権確認済み
- GA4 カスタムイベント計測（資料DL・電話・メール・FAQ等）

---

## 更新・運用メモ

- LPの編集は `index.html`、デザインは `css/v3.css` を編集
- 画像を追加する場合は `images/` に配置し、相対パスで参照
- 公開URLはリポジトリ名（`-LP`）に由来し `.../-LP/` となる仕様
- コミット後、GitHub Pages により自動デプロイされる

---

## お問い合わせ

- **フリーダイヤル:** 0120-451-035（受付：平日 9:00〜18:00）
- **TEL:** 042-595-8550
- **Email:** exptachikawa@gmail.com
- **法人サイト:** https://exp.or.jp/

---

&copy; 2026 社会福祉法人SHIP / 就労選択支援事業所EXP立川
