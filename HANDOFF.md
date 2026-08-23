# MATCHA TIMES V3 再設計 — 引き継ぎドキュメント

**作成日**: 2026-08-23  
**セッション終了時状態**: コンテキスト上限・トークン使用量上限が接近しているため、次のClaude Codeチャットへの安全な引き継ぎ

---

## 1. ブランチ・作業環境

- **現在branch**: `redesign-v3`
- **作業対象**: `v3/` 配下のみ（`v3/en/`, `v3/css/`, `v3/js/`, `v3/data/`, `v3/assets/` ）
- **絶対変更しない**: `main` branch、公開V2（`en/`、`css/`、`js/`、`assets/`）、ユーザーの元素材フォルダ(`hero etc/`、`asset02/`、`キャップ別画像/`、`Logotype MT.ai`)

---

## 2. 最新の完成機能

### A. Hero
- **新規**: 2種類のAI生成抹茶ラテ画像（`hero-main-a.webp` / `hero-main-b.webp`）をページ読込時にランダム表示（50/50）
- **仕様**: 透明背景、カップロゴ印字、蓋・ストロー・鯛焼きなし
- **高さ**: Desktop 84svh、Tablet以下 76svh、極小幅(400px) 72svh（Apple製品ページ的な短縮版）
- **背景**: スクリム強化で統一、5枚ランダム背景ローテーションは廃止、`bg-asakusa-5.webp` 固定
- **レイアウト**: 左に見出し+CTA、右に商品（余白十分、商品を主役化）
- **特記**: 過去の「キャップ分離合成」(`hero-product-base`/`hero-product-cap`)ファイルは削除せず、Hero主役から外した状態で保持

### B. MATCHA Mode
- **新規**: Desktopヘッダー専用の丸ボタン化（icon-only、葉シルエットSVG）
- **状態表現**: アイコンの fill/border-color 変化（テキストラベル「MATCHA MODE」は削除）
- **機能**: `aria-label="Toggle Matcha Mode"` 付き、`data-theme-toggle` / `aria-pressed` / localStorage ロジックは main.js で無改変
- **モバイル**: ドロワー内の「Matcha mode / Off」テキスト行はそのまま维持
- **実装**: `components.css` の `.theme-toggle.theme-toggle-icon` で スタイリング

### C. How MATCHA TIMES Works
- **構成**: Desktop=sticky左(cup画像)⊕右(ステップ)、Mobile=sticky上(cup)⊕下スクロール(ステップ)
- **内容**: Matcha → Flavor → Base → Topping の4ステップ流
- **商品PNG**: `product-pure-matcha.webp` を大きく表示、フレーバー画像は交互ベースラインで配置
- **見せ方**: 実像・実テキストのみ、「01/02/03」ラベル・Pill・抽象コピーなし

### D. Flavor Lineup（Ten ways to have it）
- **構成**: 10フレーバーを均等グリッド表示（Desktop 5×2、Mobile 2×5縦）
- **変更**: 以前の「大1枚+小10個」の主従構造を廃止、Pure/Signatureを先頭に置くが同格サイズに
- **禁止**: 1枚を特大にして他をサムネイル化、「永遠の10種固定メニュー」断定的表記

### E. Worldwide Locations ページ（locations.html）
- **マップ**: Leaflet 1.9.4 + OpenStreetMap、API不要、ローカル同梱
- **レイアウト**: フル幅・枠なし、高さ Desktop `clamp(480px,62vh,760px)`、Mobile `clamp(420px,58-60vh,520-560px)`
- **内部スクロール**: 廃止、ディレクトリは通常ページフローに移行
- **連動機能**: Country filter → map zoom + directory filter、Store click → marker focus、Marker click → directory highlight
- **Asakusa**: 大特集セクション削除→Japan配下の通常店舗として統合（`detailUrl` で Asakusa detail site へ接続）

### F. 店舗データ（locations.json / locations.js）
- **国別実データ（全5カ国、全14店舗）**:
  - Japan: 1店舗（Tokyo・Asakusa）
  - Cambodia: 4店舗（Phnom Penh 2、Siem Reap 2）
  - Thailand: 3店舗（Bangkok）
  - Indonesia: 1店舗（Jakarta）
  - Pakistan: 5店舗（Lahore 4、Bhera 1）
- **地図マーカー**: 14/14（全店舗の座標確定）
- **自動計算**: Countries/Stores/Cities 数値は locations.js から auto-compute、HTML直書きなし
- **出典**: 各国公式 netlify サイト（4月実行時 WebFetch で確定）

### G. Store Concepts / Photo Library
- **構成**: 1つの再利用可能 Lightbox コンポーネント
- **メタデータ分離**: Store Concepts → `data-kind="Concept rendering"` 表示、Photo Library → キャプションのみ（絶対に「Concept rendering」は表示しない）
- **操作**: click/tap 開く、ESC 閉じる、←→ キー、Prev/Next ボタン、swipe on mobile、background scroll lock、focus trap
- **アクセシビリティ**: `aria-hidden`、`role=button`、`alt` 文、focus 返却確認済み

### H. Desserts / Gifts（新規追加）
- **Desserts**: たい焼き・アフォガード等（店頭で楽しむ甘味）2-4点 + 短い説明
- **Gifts/Take home**: 自社ブランド缶（YURANE/SHOEN/HOJICHA/ZENRAKU）＋ギフトボックス 2-4点 + 説明
- **見せ方**: 2カラム or 縦2セクション、過剰なカードUI なし、typography + whitespace で整理
- **注記**: 第三者製品（丸久小山園の缶6点）は未使用（自社ブランドで十分）、ブランドロゴ誤表記画像(`SUSPECT-wrong-wordmark-3cups.png`) は絶対使用禁止

---

## 3. 未完了事項・次に最優先でやること

### ⚠️ **Home後半全面再編成（最優先）**
以下4ブロックに再構成予定（指示あり、実装未了）:

1. **Lifestyle / Everyday**: 着物3人写真を縮小、人と商品の日常を見せる
2. **Worldwide**: 店舗実写 1-2点 + Typography で「5 countries」伝達、Locations への導線
3. **Partnership & Media**: Press/Collaboration/Wholesale 等、Business block化（現在は孤立中）
4. **Franchise**: Business の延長として自然な導線（Home ページでは強く売り込まない）

**現在の問題**:
- 着物写真が過剰に主役化（Hero級）→ 縮小・編集
- 大写真が連続 → 役割分離
- Partnership が左下に孤立中
- Franchise copy が文章だけ

---

## 4. ユーザーが直近で指摘した問題

### A. Hero
✅ **解決**: キャップ分離素材を正式採用し、2種類の新規AI画像で主役化

### B. Locations
✅ **解決**: Map を主役に、内部スクロール廃止、Asakusa を通常店舗に統合

### C. Home中段（10 Flavors/Desserts/Gifts）
✅ **解決**: 10 flavor の主従構造廃止、Desserts/Gifts の2カテゴリ化

### D. MATCHA Mode ボタン
✅ **解決**: icon-only 丸ボタンに（Desktop ヘッダー専用）

### E. Hero 背景ランダムについて
⚠️ **判断**: 以前の 5枚ランダムから 1枚固定に変更（背景が商品可読性を奪うため）。ユーザー指示次第で再検討可

### F. **Home 後半の全面再編成**
⏳ **未了**: Lifestyle → Worldwide → Partnership → Franchise の4ブロック化、写真 Crop/役割明確化、Partnership 作り直し、Franchise 導線設計

---

## 5. 変更してはいけない部分（絶対）

- `main` branch ← 本番 V2 稼働中
- 公開V2（`en/`、`css/`、`js/`、`assets/` ルート、`Logotype MT.ai`）
- `v3/data/locations.json` の実店舗データ（国別5カ国・計14店舗・座標）
- `v3/js/main.js` の MATCHA Mode ロジック（`setTheme()`、localStorage、`aria-pressed` 等）
- Pakistan 店舗名の「MATCHA TIMES」統一表記
- Store Concepts 実装細部（8形式・24画像・Lightbox 分離メタデータ）
- Photo Library（実写のみ、「Concept rendering」絶対表示禁止）
- Worldwide Locations の Country データ・Map Marker・Directory 連動ロジック
- FC Quick View modal（20 Benefits グループ化・20項目厳密・PDF 200 OK）

---

## 6. 最新 Browser QA 結果（確定済み）

### ✅ 確認済み（全サイズで動作）
- **1440**: Map full width + Directory flow、Hero 84svh、10-flavor 5×2 grid、Desktop レイアウト完全
- **768**: Tablet view、Hero 76svh、Directory 1-col、Ten ways 2-col or horizontal scroll
- **430/390/375**: Mobile layouts、横溢れなし (`scrollWidth === innerWidth`)、Hero 72-76svh
- **全ブレークポイント共通**: 
  - Lightbox ESC close、focus trap、background scroll lock
  - Map/Country/Store 連動動作（ズーム・フォーカス・ハイライト）
  - MATCHA Mode toggle（緑テーマ切替）
  - Mobile nav drawer（ハンバーガー開閉、Escape close）
  - Scroll reveals（IntersectionObserver + `prefers-reduced-motion` 対応）

---

## 7. git log（最新5コミット）

```
33dcf6a Add HANDOFF.md: session handoff documentation for next Claude Code chat
ef631d1 Ten ways: equal ten-item shelf (no hero cup); split counter shelf into Desserts and Gifts & take home sections
762a174 Locations page: map as full-width hero, directory as normal page flow (no internal scroll), Asakusa folded into ordinary Japan entry
47fce23 Hero rework: two-image random product shot, calmer ground, tighter height, icon-only Matcha mode button
961be11 Break up the last uniform grid, and record the build in NOTES
```

**全コミット履歴**: `git log --oneline` で 20+ コミット、`main` との分岐点は `d240bf1 V2: full renewal grounded in...`

---

## 8. 次のセッション開始時のチェックリスト

1. **最初に読むファイル**: このファイル（`HANDOFF.md`）と `v3/NOTES.md`
2. **確認**: `git status` が clean（untracked は元素材フォルダのみ）
3. **次タスク**: Home 後半 4ブロック再編（最優先）
4. **実装対象**: `v3/en/index.html` 、`v3/css/`、`v3/js/`
5. **変更禁止確認**: `main`, `v3/data/locations.json`, `v3/js/main.js` の MATCHA Mode ロジック
6. **Preview サーバー**: `cd v3 && python3 -m http.server 8010` で起動可能

---

## 9. 完成度スナップショット（セッション終了時）

- **Design Score**: 前回 71→88（最新エージェント報告）
- **Functional Integrity**: ✅ 全ボタン・リンク実クリック監査完了、デッドリンク 0件
- **Accessibility**: ✅ focus trap、scroll lock、Escape close、aria 属性実装済み
- **Mobile QA**: ✅ 横溢れなし、tap size 適正、orientation 対応
- **Performance**: ✅ WebP 最適化、CSS/JS dependency-free、Leaflet ローカル同梱
- **Data Integrity**: ✅ locations.json から auto-compute、手書き数値なし、5カ国 14 店舗確定

---

**作成者**: Claude Code エージェント  
**最終 commit hash**: 33dcf6a (HANDOFF.md コミット)  
**作業セッション**: 2026-08-23  
**次セッションへの引き継ぎ完了**: ✅  

---

## 補足：次のセッション最初の実装指示（Home後半4ブロック再編成）

**Home後半の全面再編集**（Desserts/Gifts 以降 ~ Footer 前）

新しい流れ：
```
Lifestyle / Everyday Matcha
         ↓
    Worldwide
         ↓
Partnership & Media
         ↓
  Franchise
         ↓
    Footer
```

**主な修正内容**:
1. 着物3人写真を巨大Hero級表示からEditorialサイズへ縮小（60-70vh程度）
2. 大写真→大写真の単調な連続を解消、役割分離（Lifestyle / Worldwide で別々の意味を持たせる）
3. Worldwide写真：実店舗・5カ国展開を主役に、Locationsへの導線明確化
4. Cambodiaの緑カート画像：用途明確化（Worldwide? Events/Pop-up? ）して統合
5. Partnership & Media：孤立配置を作り直し、Business block化（Press/Collab/Wholesale等）
6. Franchise：Home最後の自然なBusiness導線として整理（強く売り込まない）
7. 写真サイズに明確なHierarchy（Hero > Medium/Editorial > Small support > Typography-led）
8. Mobileで巨大写真が延々続く構造を解消
9. AI的な要素（eyebrow小文字 / 01/02/03番号 / 同じカード反復 / 巨大Serif / Pill乱発 / 抽象的journey/timeless等）を追加しない

**使用禁止画像**：
- `SUSPECT-wrong-wordmark-3cups.png` ← ブランドロゴが誤表記（「Thank you so matcha」ではなく「Treat you so matcha」）、絶対使用禁止
- 丸久小山園の缶6点 ← 第三者製品、自社ブランドで十分だったため未使用
- `atmosphere-whisking-bowl.png` ← 雰囲気カット、用途明確でないため未使用

**変更禁止（前セッション完成版）**:
- main / 公開V2
- Hero / MATCHA Mode / How MATCHA TIMES Works / Ten ways / Desserts/Gifts
- Worldwide Locations Map / 店舗データ / Country連動
- Franchise full page
- Store Concepts / Photo Library / Lightbox
- locations.json / main.js (MATCHA Mode logic)
