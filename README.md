# マインスイーパ

クラシックなマインスイーパゲームの React + TypeScript 実装です。

![マインスイーパ](https://img.shields.io/badge/game-minesweeper-blue)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue)
![Vite](https://img.shields.io/badge/Vite-5.4.2-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.4-cyan)

## 機能

- **12×12 固定サイズのボード**
- **ランダム爆弾配置**: 1〜80個の爆弾がランダムに配置
- **初回クリック保護**: 最初にクリックした位置には爆弾を配置しない
- **連鎖開示**: 周囲に爆弾がないセルは自動的に展開
- **フラグ機能**: 右クリックで爆弾の位置をマーク
- **タイマー機能**: ゲーム開始からの経過時間を表示
- **残りフラグ数表示**: 爆弾数 - 設置済みフラグ数を表示
- **リセット機能**: 新しいゲームをいつでも開始可能

## 技術スタック

- **フロントエンド**: React 18.3.1
- **言語**: TypeScript 5.5.3
- **ビルドツール**: Vite 5.4.2
- **スタイリング**: Tailwind CSS 3.4.4
- **コード品質**: ESLint + Prettier

## セットアップ

### 前提条件

- Node.js 18+ がインストールされている
- npm または pnpm がインストールされている

### インストール

```bash
# 依存関係のインストール
npm install
```

## 開発

### 開発サーバー起動

```bash
npm run dev
```

ブラウザで http://localhost:5173/ を開くとゲームが表示されます。

### ビルド

```bash
# プロダクションビルド
npm run build

# ビルド結果のプレビュー
npm run preview
```

### コード品質チェック

```bash
# ESLint 実行
npm run lint

# TypeScript 型チェック
npx tsc --noEmit

# Prettier でフォーマット
npm run format
```

## 遊び方

### 基本操作

- **左クリック**: セルを開く
- **右クリック**: フラグを設置/解除
- **リセットボタン**: 新しいゲームを開始

### ゲームルール

1. ボード上の爆弾以外のすべてのセルを開くとクリア
2. 爆弾を開くとゲームオーバー
3. 開いたセルには周囲の爆弾数（1〜8）が表示される
4. 周囲に爆弾がないセルを開くと、連鎖的に周囲のセルが開く
5. 爆弾の位置を覚えるために、フラグを立てることができる

### ヒント

- 数字は周囲8方向（上下左右斜め）の爆弾数を表す
- フラグを使って爆弾の位置を記憶しよう
- 最初のクリックは必ず安全

## プロジェクト構造

```
src/
├── components/        # React コンポーネント
│   ├── App.tsx       # ルートコンポーネント
│   ├── Header.tsx    # ヘッダー
│   ├── GameBoard.tsx # ゲームボード
│   ├── Cell.tsx      # セル
│   └── ...
├── hooks/            # カスタム Hooks
│   ├── useGameState.ts  # ゲーム状態管理
│   └── useTimer.ts      # タイマー管理
├── types/            # TypeScript 型定義
│   └── game.ts
├── utils/            # ユーティリティ関数
│   ├── boardUtils.ts    # ボード操作
│   ├── cellUtils.ts     # セル操作
│   └── gameLogic.ts     # ゲームロジック
├── constants/        # 定数定義
│   └── game.ts
└── styles/           # グローバルスタイル
    └── index.css
```

## ドキュメント

詳細な設計ドキュメントは `docs/` ディレクトリを参照してください：

- `product-requirements.md` - プロダクト要求定義
- `functional-design.md` - 機能設計
- `architecture.md` - 技術仕様
- `repository-structure.md` - リポジトリ構造
- `development-guidelines.md` - 開発ガイドライン
- `glossary.md` - ユビキタス言語定義

## 開発プロセス

本プロジェクトは仕様駆動開発（Specification-Driven Development）に基づいて開発されました。

実装の詳細は `.steering/20251128-initial-implementation/` を参照してください。

## ライセンス

MIT

## 作者

Claude Code により生成
