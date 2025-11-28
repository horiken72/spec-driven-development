# 技術仕様書: マインスイーパ

## 1. テクノロジースタック

### 1.1 フロントエンド

#### コア技術
- **React** 18.x
  - 理由: コンポーネントベースの UI 構築、効率的な状態管理、豊富なエコシステム
  - 使用機能: Hooks (useState, useEffect, useCallback, useMemo)

- **TypeScript** 5.x
  - 理由: 型安全性、開発時のエラー検出、優れた IDE サポート
  - 設定: strict モード有効化

#### ビルドツール
- **Vite** 5.x
  - 理由: 高速な開発サーバー、最適化されたビルド、React + TypeScript の優れたサポート
  - プラグイン: @vitejs/plugin-react

#### スタイリング
- **Tailwind CSS** 3.x
  - 理由: ユーティリティファーストのアプローチ、高速な UI 開発、一貫したデザイン
  - カスタマイズ: マインスイーパ用のカスタムカラーパレット

### 1.2 開発ツール

#### コード品質
- **ESLint** 8.x
  - 設定: eslint-config-airbnb-typescript
  - ルール: React Hooks、TypeScript 推奨ルール

- **Prettier** 3.x
  - 目的: コードフォーマットの統一
  - 統合: ESLint と連携

#### 型チェック
- **TypeScript Compiler**
  - strict: true
  - noImplicitAny: true
  - strictNullChecks: true

### 1.3 パッケージ管理
- **npm** または **pnpm**
  - package.json による依存関係管理
  - package-lock.json によるバージョン固定

### 1.4 バージョン管理
- **Git**
  - プラットフォーム: GitHub / GitLab / Bitbucket
  - ブランチ戦略: 後述

## 2. アーキテクチャパターン

### 2.1 全体アーキテクチャ

```mermaid
graph TB
    subgraph "ブラウザ"
        subgraph "React Application"
            UI[UI Components]
            Logic[Game Logic]
            State[State Management]
            Utils[Utilities]
        end
    end

    UI -->|状態参照| State
    UI -->|イベント発火| Logic
    Logic -->|状態更新| State
    Logic -->|ヘルパー関数| Utils
    State -->|再レンダリング| UI

    style UI fill:#e1f5ff
    style Logic fill:#ffe1f5
    style State fill:#f5ffe1
    style Utils fill:#fff5e1
```

### 2.2 レイヤー構造

```
┌─────────────────────────────────┐
│     Presentation Layer          │  ← UI Components (React)
├─────────────────────────────────┤
│     Application Layer           │  ← Game Logic & State Management
├─────────────────────────────────┤
│     Utility Layer               │  ← Helper Functions
└─────────────────────────────────┘
```

### 2.3 設計パターン

#### Component Pattern
- **Container / Presentation パターン**
  - Container: 状態管理とロジック
  - Presentation: UI の描画のみ

#### State Management Pattern
- **Single Source of Truth**
  - App コンポーネントで GameState を一元管理
  - Props drilling でデータを子コンポーネントに渡す

#### Algorithm Pattern
- **Flood Fill (連鎖開示)**
  - 再帰的アルゴリズムまたは BFS/DFS

## 3. 技術的制約と要件

### 3.1 ブラウザ対応

#### サポート対象
- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

#### 非サポート
- Internet Explorer

### 3.2 実行環境
- **クライアントサイドのみ**
  - サーバーサイド不要
  - 静的ホスティング可能（GitHub Pages, Netlify, Vercel など）

### 3.3 依存関係の制約
- **最小限の外部依存**
  - React 関連パッケージのみ
  - 不要なライブラリの追加を避ける

### 3.4 セキュリティ要件
- **XSS 対策**
  - React の自動エスケープを活用
  - dangerouslySetInnerHTML は使用しない

- **CSP (Content Security Policy)**
  - インラインスクリプトを避ける（Vite のビルド設定）

### 3.5 アクセシビリティ
- **最低限の対応**
  - セマンティック HTML の使用
  - キーボード操作は初回実装対象外

## 4. パフォーマンス要件

### 4.1 目標指標

#### ロードパフォーマンス
- **初回ロード時間**: < 2秒
- **JavaScript バンドルサイズ**: < 200KB (gzip 圧縮後)
- **CSS サイズ**: < 50KB (gzip 圧縮後)

#### ランタイムパフォーマンス
- **セルクリック応答**: < 100ms
- **連鎖開示処理**: < 300ms (最大連鎖時)
- **フラグ設置応答**: < 50ms
- **ゲームリセット**: < 200ms

#### レンダリング
- **FPS**: 60fps 維持
- **再レンダリング**: 最小限に抑制

### 4.2 最適化手法

#### コンポーネント最適化
```typescript
// React.memo でセルの不要な再レンダリングを防止
export const Cell = React.memo(CellComponent);

// useCallback でイベントハンドラーの再生成を防止
const handleCellClick = useCallback((row: number, col: number) => {
  // ...
}, [gameState]);
```

#### 状態更新の最適化
- 状態更新を batching して一度にまとめる
- 連鎖開示は一度の状態更新で完了させる

#### ビルド最適化
- Vite の自動コード分割
- Tree shaking による不要コードの削除
- Minification と圧縮

## 5. データフロー

### 5.1 状態管理フロー

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant Logic
    participant State

    User->>UI: セルクリック
    UI->>Logic: handleCellClick(row, col)
    Logic->>Logic: 爆弾配置 (初回のみ)
    Logic->>Logic: セル開示処理
    Logic->>Logic: 連鎖開示判定
    Logic->>Logic: 勝敗判定
    Logic->>State: setState(newGameState)
    State->>UI: 再レンダリング
    UI->>User: 画面更新
```

### 5.2 ゲーム初期化フロー

```mermaid
flowchart TD
    Start([アプリ起動]) --> Init[ゲーム初期化]
    Init --> CreateBoard[12x12 ボード生成]
    CreateBoard --> InitCells[全セル初期化]
    InitCells --> SetState[初期状態設定]
    SetState --> WaitClick[最初のクリック待機]

    WaitClick --> FirstClick{最初のクリック?}
    FirstClick -->|Yes| PlaceMines[爆弾配置]
    PlaceMines --> CalcNeighbors[周囲爆弾数計算]
    CalcNeighbors --> StartTimer[タイマー開始]
    StartTimer --> RevealCell[セル開示]

    FirstClick -->|No| RevealCell
    RevealCell --> CheckWin{勝利判定}
    CheckWin -->|勝利| Won[ゲームクリア]
    CheckWin -->|継続| WaitClick
    RevealCell --> CheckLose{爆弾踏み?}
    CheckLose -->|Yes| Lost[ゲームオーバー]
    CheckLose -->|No| WaitClick

    Won --> End([終了])
    Lost --> End
```

## 6. ファイル構成とモジュール設計

### 6.1 ディレクトリ構造（概要）

```
src/
├── components/        # React コンポーネント
├── hooks/            # カスタム Hooks
├── types/            # TypeScript 型定義
├── utils/            # ユーティリティ関数
├── constants/        # 定数
├── styles/           # グローバルスタイル
└── App.tsx           # ルートコンポーネント
```

詳細は `repository-structure.md` を参照。

### 6.2 モジュール分割方針

#### コンポーネントモジュール
- 1 コンポーネント = 1 ファイル
- Props の型定義は同一ファイル内

#### ロジックモジュール
- ゲームロジックは utils/ に分離
- 純粋関数として実装（副作用なし）

#### 型定義モジュール
- 共通型は types/ に集約
- ドメインモデル（Cell, GameState）を定義

## 7. ビルドとデプロイ

### 7.1 ビルドプロセス

```bash
# 開発サーバー起動
npm run dev

# プロダクションビルド
npm run build

# ビルド結果のプレビュー
npm run preview
```

### 7.2 ビルド成果物

```
dist/
├── index.html           # エントリーポイント
├── assets/
│   ├── index.[hash].js  # JavaScript バンドル
│   └── index.[hash].css # CSS バンドル
└── favicon.ico          # ファビコン (オプション)
```

### 7.3 デプロイ先（推奨）

#### 静的ホスティング
- **Vercel**
  - 理由: Vite との統合が優秀、自動デプロイ
- **Netlify**
  - 理由: 簡単な設定、継続的デプロイ
- **GitHub Pages**
  - 理由: 無料、GitHub との統合

#### デプロイ手順
1. `npm run build` でビルド
2. `dist/` フォルダをホスティングサービスにアップロード
3. または Git push で自動デプロイ（CI/CD）

## 8. 開発環境

### 8.1 推奨 IDE
- **Visual Studio Code**
  - 拡張機能:
    - ESLint
    - Prettier
    - TypeScript
    - Tailwind CSS IntelliSense

### 8.2 Node.js バージョン
- **Node.js** 18.x 以上
- **npm** 9.x 以上（または pnpm 8.x 以上）

### 8.3 開発サーバー
- Vite Dev Server
  - HMR (Hot Module Replacement) 対応
  - ポート: 5173 (デフォルト)

## 9. テスト戦略（将来の拡張）

初回実装ではテストは対象外ですが、将来的には以下を検討：

### 9.1 単体テスト
- **フレームワーク**: Vitest
- **対象**: ユーティリティ関数、ゲームロジック

### 9.2 コンポーネントテスト
- **フレームワーク**: React Testing Library
- **対象**: 主要コンポーネント

### 9.3 E2E テスト
- **フレームワーク**: Playwright
- **対象**: ゲームフロー全体

## 10. 監視とログ（将来の拡張）

初回実装では対象外ですが、将来的には以下を検討：

- **エラートラッキング**: Sentry
- **アナリティクス**: Google Analytics
- **パフォーマンス監視**: Web Vitals

## 11. 技術的負債の管理

### 11.1 コード品質維持
- ESLint による静的解析
- Prettier による自動フォーマット
- TypeScript による型チェック

### 11.2 依存関係の更新
- 定期的な npm audit の実行
- セキュリティアップデートの適用

## 12. スケーラビリティ

### 12.1 現在の設計での制限
- 12×12 ボード固定（144 セル）
- クライアントサイドのみ
- ローカルストレージなし

### 12.2 将来の拡張可能性
- ボードサイズの可変対応
- 難易度設定の追加
- ハイスコア記録（LocalStorage）
- PWA 対応

## 13. まとめ

本アーキテクチャは以下の原則に基づいています：

1. **シンプルさ**: 最小限の依存関係、明確な構造
2. **保守性**: TypeScript による型安全性、ESLint/Prettier による品質維持
3. **パフォーマンス**: React の最適化手法、効率的なアルゴリズム
4. **拡張性**: 将来の機能追加を考慮した設計

これにより、堅牢で保守しやすいマインスイーパアプリケーションを実現します。
