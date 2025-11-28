# リポジトリ構造定義書: マインスイーパ

## 1. 概要

本ドキュメントでは、マインスイーパプロジェクトのディレクトリ構造、ファイル配置ルール、命名規則を定義します。

## 2. 全体構造

```
spec-driven-development/
├── .steering/                    # 作業単位のステアリングファイル
│   └── YYYYMMDD-タイトル/
│       ├── requirements.md
│       ├── design.md
│       └── tasklist.md
├── docs/                         # 永続的ドキュメント
│   ├── product-requirements.md
│   ├── functional-design.md
│   ├── architecture.md
│   ├── repository-structure.md
│   ├── development-guidelines.md
│   └── glossary.md
├── public/                       # 静的アセット
│   └── favicon.ico
├── src/                          # ソースコード
│   ├── components/               # React コンポーネント
│   │   ├── App.tsx
│   │   ├── Header.tsx
│   │   ├── MineCounter.tsx
│   │   ├── Timer.tsx
│   │   ├── ResetButton.tsx
│   │   ├── GameBoard.tsx
│   │   └── Cell.tsx
│   ├── hooks/                    # カスタム Hooks
│   │   ├── useGameState.ts
│   │   └── useTimer.ts
│   ├── types/                    # TypeScript 型定義
│   │   └── game.ts
│   ├── utils/                    # ユーティリティ関数
│   │   ├── boardUtils.ts
│   │   ├── gameLogic.ts
│   │   └── cellUtils.ts
│   ├── constants/                # 定数定義
│   │   └── game.ts
│   ├── styles/                   # グローバルスタイル
│   │   └── index.css
│   ├── main.tsx                  # エントリーポイント
│   └── vite-env.d.ts            # Vite 型定義
├── .eslintrc.json               # ESLint 設定
├── .prettierrc                  # Prettier 設定
├── .gitignore                   # Git 無視ファイル
├── index.html                   # HTML テンプレート
├── package.json                 # npm 設定
├── tsconfig.json                # TypeScript 設定
├── tsconfig.node.json           # Node 用 TypeScript 設定
├── vite.config.ts               # Vite 設定
├── tailwind.config.js           # Tailwind CSS 設定
├── postcss.config.js            # PostCSS 設定
├── CLAUDE.md                    # プロジェクトメモリ
└── README.md                    # プロジェクト説明
```

## 3. ディレクトリの役割

### 3.1 ルートディレクトリ

| ファイル/ディレクトリ | 役割 |
|---------------------|------|
| `.steering/` | 作業単位のステアリングファイル格納 |
| `docs/` | 永続的なドキュメント格納 |
| `public/` | ビルド時にそのままコピーされる静的ファイル |
| `src/` | アプリケーションのソースコード |
| `CLAUDE.md` | プロジェクト開発ルールとメモリ |
| `README.md` | プロジェクトの概要と使い方 |

### 3.2 src/ ディレクトリ

#### src/components/
**役割**: React コンポーネントを格納

**配置ルール**:
- 1 コンポーネント = 1 ファイル
- ファイル名は PascalCase（例: `GameBoard.tsx`）
- コンポーネント名とファイル名を一致させる
- Props の型定義は同じファイル内に記述

**ファイル構造例**:
```typescript
// src/components/Cell.tsx
interface CellProps {
  cell: Cell;
  onClick: () => void;
  onRightClick: () => void;
}

export const Cell: React.FC<CellProps> = ({ cell, onClick, onRightClick }) => {
  // コンポーネント実装
};
```

#### src/hooks/
**役割**: カスタム React Hooks を格納

**配置ルール**:
- ファイル名は `use` で始まる camelCase（例: `useGameState.ts`）
- 1 Hook = 1 ファイル
- Hook 名とファイル名を一致させる

**ファイル構造例**:
```typescript
// src/hooks/useGameState.ts
export const useGameState = () => {
  // Hook 実装
  return { gameState, handleCellClick, resetGame };
};
```

#### src/types/
**役割**: 共通の TypeScript 型定義を格納

**配置ルール**:
- ファイル名は camelCase（例: `game.ts`）
- ドメインごとにファイルを分割
- interface と type を定義

**ファイル構造例**:
```typescript
// src/types/game.ts
export interface Cell {
  id: string;
  row: number;
  col: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
}

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

export interface GameState {
  // ...
}
```

#### src/utils/
**役割**: ユーティリティ関数を格納

**配置ルール**:
- ファイル名は camelCase（例: `boardUtils.ts`）
- 純粋関数として実装（副作用なし）
- 機能ごとにファイルを分割

**ファイル構造例**:
```typescript
// src/utils/boardUtils.ts
export const createEmptyBoard = (): Cell[][] => {
  // 実装
};

export const placeMines = (
  board: Cell[][],
  mineCount: number,
  excludeRow: number,
  excludeCol: number
): void => {
  // 実装
};
```

#### src/constants/
**役割**: アプリケーション全体で使用する定数を格納

**配置ルール**:
- ファイル名は camelCase（例: `game.ts`）
- 定数名は UPPER_SNAKE_CASE
- export const で定義

**ファイル構造例**:
```typescript
// src/constants/game.ts
export const BOARD_SIZE = 12;
export const MIN_MINES = 1;
export const MAX_MINES = 80;

export const CELL_COLORS = {
  1: '#0000FF',
  2: '#008000',
  3: '#FF0000',
  4: '#000080',
  5: '#800000',
  6: '#008080',
  7: '#000000',
  8: '#808080',
} as const;
```

#### src/styles/
**役割**: グローバル CSS やスタイル関連ファイルを格納

**配置ルール**:
- `index.css`: グローバルスタイルと Tailwind ディレクティブ
- 追加のスタイルファイルは必要に応じて作成

**ファイル構造例**:
```css
/* src/styles/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* グローバルスタイル */
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
}
```

### 3.3 docs/ ディレクトリ

**役割**: 永続的なドキュメントを格納

| ファイル | 内容 |
|---------|------|
| `product-requirements.md` | プロダクト要求定義 |
| `functional-design.md` | 機能設計 |
| `architecture.md` | 技術仕様 |
| `repository-structure.md` | リポジトリ構造（本ファイル） |
| `development-guidelines.md` | 開発ガイドライン |
| `glossary.md` | ユビキタス言語定義 |

### 3.4 .steering/ ディレクトリ

**役割**: 作業単位のステアリングファイルを格納

**命名規則**: `YYYYMMDD-開発タイトル/`

**例**:
```
.steering/
├── 20250128-initial-implementation/
│   ├── requirements.md
│   ├── design.md
│   └── tasklist.md
└── 20250201-add-difficulty-levels/
    ├── requirements.md
    ├── design.md
    └── tasklist.md
```

## 4. ファイル命名規則

### 4.1 一般ルール

| ファイルタイプ | 命名規則 | 例 |
|--------------|---------|-----|
| React コンポーネント | PascalCase + .tsx | `GameBoard.tsx` |
| TypeScript ファイル | camelCase + .ts | `gameLogic.ts` |
| 型定義ファイル | camelCase + .ts | `game.ts` |
| Hook ファイル | use + PascalCase + .ts | `useGameState.ts` |
| CSS ファイル | camelCase + .css | `index.css` |
| 設定ファイル | kebab-case または ドット始まり | `vite.config.ts`, `.eslintrc.json` |
| ドキュメント | kebab-case + .md | `product-requirements.md` |

### 4.2 特殊ファイル

| ファイル | 役割 |
|---------|------|
| `main.tsx` | アプリケーションのエントリーポイント |
| `App.tsx` | ルートコンポーネント |
| `index.html` | HTML テンプレート |
| `vite-env.d.ts` | Vite の型定義 |

## 5. インポートパス規則

### 5.1 相対パスと絶対パス

#### 相対パス（推奨）
同じディレクトリまたは近い階層のファイル:
```typescript
import { Cell } from './Cell';
import { createEmptyBoard } from '../utils/boardUtils';
```

#### 絶対パス
src/ からの絶対パス（tsconfig で設定）:
```typescript
import { Cell } from '@/components/Cell';
import { GameState } from '@/types/game';
import { BOARD_SIZE } from '@/constants/game';
```

### 5.2 インポート順序

```typescript
// 1. 外部ライブラリ
import React, { useState, useEffect } from 'react';

// 2. 型定義
import type { Cell, GameState } from '@/types/game';

// 3. コンポーネント
import { GameBoard } from '@/components/GameBoard';

// 4. Hooks
import { useGameState } from '@/hooks/useGameState';

// 5. ユーティリティ
import { createEmptyBoard } from '@/utils/boardUtils';

// 6. 定数
import { BOARD_SIZE } from '@/constants/game';

// 7. スタイル
import '@/styles/index.css';
```

## 6. ファイルサイズガイドライン

### 6.1 推奨サイズ

| ファイルタイプ | 推奨最大行数 |
|--------------|-------------|
| コンポーネント | 200 行 |
| Hook | 100 行 |
| ユーティリティ | 300 行 |
| 型定義 | 制限なし |

### 6.2 分割の目安
- 1 つのコンポーネントが 200 行を超える場合は分割を検討
- 関連する機能ごとにファイルを分ける
- 再利用可能な部分は別コンポーネント/関数として抽出

## 7. ビルド成果物

### 7.1 dist/ ディレクトリ（生成される）

```
dist/
├── index.html
├── assets/
│   ├── index.[hash].js
│   ├── index.[hash].css
│   └── favicon.ico
└── vite.svg (Vite デフォルトアイコン)
```

**注意**: `dist/` ディレクトリは `.gitignore` に含める

## 8. 設定ファイル詳細

### 8.1 package.json
**役割**: npm の依存関係とスクリプト定義

**主要スクリプト**:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "format": "prettier --write \"src/**/*.{ts,tsx,css}\""
  }
}
```

### 8.2 tsconfig.json
**役割**: TypeScript コンパイラ設定

**主要設定**:
- `strict: true`
- `baseUrl: "./src"`
- `paths: { "@/*": ["*"] }`

### 8.3 vite.config.ts
**役割**: Vite のビルド設定

**主要設定**:
- React プラグイン
- パス解決の alias 設定

### 8.4 tailwind.config.js
**役割**: Tailwind CSS のカスタマイズ

**主要設定**:
- カスタムカラーパレット
- content パス設定

### 8.5 .eslintrc.json
**役割**: ESLint のルール設定

**主要設定**:
- `extends: ["airbnb-typescript"]`
- React Hooks ルール有効化

### 8.6 .prettierrc
**役割**: コードフォーマットルール

**主要設定**:
- `semi: true`
- `singleQuote: true`
- `tabWidth: 2`

## 9. .gitignore 設定

```gitignore
# 依存関係
node_modules/

# ビルド成果物
dist/
dist-ssr/

# ログ
*.log

# エディタ
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db

# 環境変数（将来追加時）
.env
.env.local
```

## 10. ファイル作成チェックリスト

新しいファイルを作成する際のチェック項目：

- [ ] 適切なディレクトリに配置されている
- [ ] 命名規則に従っている
- [ ] 必要な型定義が含まれている
- [ ] インポート順序が正しい
- [ ] ESLint エラーがない
- [ ] Prettier でフォーマット済み
- [ ] 適切なコメントが含まれている（複雑なロジックのみ）

## 11. まとめ

本リポジトリ構造は以下の原則に基づいています：

1. **明確な責任分離**: コンポーネント、ロジック、型、ユーティリティを分離
2. **スケーラビリティ**: 機能追加時にファイルを追加しやすい構造
3. **保守性**: 統一された命名規則とディレクトリ構造
4. **発見性**: ファイルの場所が予測しやすい

この構造に従うことで、一貫性のあるコードベースを維持できます。
