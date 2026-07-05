# 🧮 フラッシュ暗算道場 — FLASH ANZAN DOJO

フラッシュ暗算のトレーニングアプリ。フラッシュ暗算検定に準拠した級体系（20級 〜 1級 〜 十段）で、初心者から上級者まで段階的にステップアップできます。

React + Vite 製。GitHub Pages でそのまま公開できます。

## 機能

- **チュートリアル** — ルール説明と、ゆっくり速度の体験ラウンド
- **練習モード** — 解放済みの級を自由に選んで反復練習
- **試験モード** — 挑戦中の級で10問出題。**7問以上正解で合格**し、次の級が解放
- **級体系** — 桁数 × 口数 × 表示秒数で難度が上がる全30段階（20級 → 十段）
- **成績記録** — 日別正答率のグラフ、試験履歴、通算成績（localStorage に保存）
- **ダーク / ライトテーマ** 切り替え
- **効果音** — Web Audio API 生成（音声ファイル不要）。ヘッダーの ♪ でオン/オフ
- **テンキー / キーボード入力** — 数字キー・Enter（解答）・Backspace（削除）対応

## ローカルで動かす

```bash
npm install
npm run dev
```

http://localhost:5173 で起動します。

## GitHub Pages へのデプロイ

GitHub Actions によるデプロイを同梱しています（`.github/workflows/deploy.yml`）。

1. GitHub で新しいリポジトリを作成する（例: `flash-anzan-dojo`）
2. このプロジェクトを push する

   ```bash
   git init
   git add -A
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<ユーザー名>/<リポジトリ名>.git
   git push -u origin main
   ```

3. リポジトリの **Settings → Pages** を開き、**Source** を **GitHub Actions** に設定する
4. push のたびに自動でビルド & デプロイされ、`https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます

> `vite.config.js` の `base: './'` により相対パスでビルドされるため、リポジトリ名を変えても設定変更は不要です。

## 級体系（抜粋）

| 級 | 出題 | 表示時間 |
|---|---|---|
| 20級 | 1桁 3口 | 5.0秒 |
| 10級 | 1桁 10口 | 3.5秒 |
| 1級 | 2桁 12口 | 5.5秒 |
| 初段 | 2桁 15口 | 6.0秒 |
| 十段 | 3桁 15口 | 5.0秒 |

全テーブルは [`src/lib/levels.js`](src/lib/levels.js) を参照。数値を編集すれば難度を自由に調整できます。

## 構成

```
src/
├── main.jsx              # エントリポイント
├── App.jsx               # 画面遷移・テーマ・状態の永続化
├── styles.css            # ダーク/ライトのデザイントークン
├── lib/
│   ├── levels.js         # 級テーブル・出題生成
│   ├── storage.js        # localStorage の読み書き
│   └── audio.js          # Web Audio API 効果音
└── components/
    ├── Home.jsx          # ホーム（現在の級・モード選択）
    ├── Tutorial.jsx      # チュートリアル
    ├── Practice.jsx      # 練習モード
    ├── Exam.jsx          # 試験モード
    ├── FlashRound.jsx    # フラッシュ表示エンジン（1問ぶん）
    ├── NumberPad.jsx     # テンキー
    └── Stats.jsx         # 成績（SVGグラフ・履歴）
```

## データについて

記録・進捗はブラウザの `localStorage`（キー: `flash-anzan-dojo-v1`）にのみ保存されます。サーバー送信はありません。成績画面の「記録をリセット」で全消去できます。
