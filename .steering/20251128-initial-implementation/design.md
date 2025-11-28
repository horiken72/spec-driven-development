# 初回実装設計書

## 1. 概要

本ドキュメントでは、マインスイーパの初回実装における具体的な設計を定義します。
永続的ドキュメント（functional-design.md、architecture.md）に基づき、実装レベルの詳細を記述します。

## 2. 実装アプローチ

### 2.1 開発戦略

#### ボトムアップアプローチ
1. **基盤レイヤー**: 型定義、定数、ユーティリティ関数
2. **ロジックレイヤー**: ゲームロジック（ボード生成、爆弾配置、連鎖開示）
3. **コンポーネントレイヤー**: UI コンポーネント（Cellから開始）
4. **統合レイヤー**: App コンポーネントで全体を統合

#### 段階的実装
- **Phase 1**: 環境セットアップ、基本構造
- **Phase 2**: コアロジック実装
- **Phase 3**: UI コンポーネント実装
- **Phase 4**: 統合とスタイリング
- **Phase 5**: テストと最適化

### 2.2 技術スタック詳細

```
React 18.3.1
TypeScript 5.5.3
Vite 5.4.2
Tailwind CSS 3.4.1
ESLint 8.57.0
Prettier 3.3.3
```

## 3. ディレクトリ構造

### 3.1 最終的なディレクトリ構造

```
src/
├── components/
│   ├── App.tsx                 # ルートコンポーネント
│   ├── Header.tsx              # ヘッダー
│   ├── MineCounter.tsx         # 残りフラグ数表示
│   ├── Timer.tsx               # タイマー表示
│   ├── ResetButton.tsx         # リセットボタン
│   ├── GameBoard.tsx           # ゲームボード
│   └── Cell.tsx                # セル
├── hooks/
│   ├── useGameState.ts         # ゲーム状態管理
│   └── useTimer.ts             # タイマー管理
├── types/
│   └── game.ts                 # 型定義
├── utils/
│   ├── boardUtils.ts           # ボード関連ユーティリティ
│   ├── cellUtils.ts            # セル関連ユーティリティ
│   └── gameLogic.ts            # ゲームロジック
├── constants/
│   └── game.ts                 # 定数定義
├── styles/
│   └── index.css               # グローバルスタイル
├── main.tsx                    # エントリーポイント
└── vite-env.d.ts              # Vite型定義
```

## 4. 型定義設計

### 4.1 types/game.ts

```typescript
// セルの型定義
export interface Cell {
  id: string;              // "row-col" 形式
  row: number;             // 0-11
  col: number;             // 0-11
  isMine: boolean;         // 爆弾かどうか
  isRevealed: boolean;     // 開示されているか
  isFlagged: boolean;      // フラグが立っているか
  neighborMines: number;   // 周囲の爆弾数 (0-8)
}

// ゲーム状態の型定義
export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

// ゲーム全体の状態
export interface GameState {
  board: Cell[][];           // 12x12のセル配列
  status: GameStatus;        // ゲーム状態
  mineCount: number;         // 爆弾総数 (1-80)
  flagCount: number;         // 設置済みフラグ数
  revealedCount: number;     // 開示済みセル数
  startTime: number | null;  // ゲーム開始時刻（ミリ秒）
  elapsedTime: number;       // 経過時間（秒）
  isFirstClick: boolean;     // 最初のクリックかどうか
}
```

## 5. 定数設計

### 5.1 constants/game.ts

```typescript
// ボードサイズ
export const BOARD_SIZE = 12;

// 爆弾数の範囲
export const MIN_MINES = 1;
export const MAX_MINES = 80;

// セルの総数
export const TOTAL_CELLS = BOARD_SIZE * BOARD_SIZE; // 144

// 数字の色マッピング（Tailwind CSS クラス）
export const CELL_NUMBER_COLORS: Record<number, string> = {
  1: 'text-blue-600',
  2: 'text-green-600',
  3: 'text-red-600',
  4: 'text-blue-900',
  5: 'text-red-900',
  6: 'text-teal-600',
  7: 'text-black',
  8: 'text-gray-600',
} as const;

// 8方向のオフセット（上下左右斜め）
export const DIRECTIONS = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1],           [0, 1],
  [1, -1],  [1, 0],  [1, 1],
] as const;
```

## 6. ユーティリティ関数設計

### 6.1 utils/cellUtils.ts

```typescript
import type { Cell } from '@/types/game';

/**
 * 空のセルを作成
 */
export const createEmptyCell = (row: number, col: number): Cell => {
  return {
    id: `${row}-${col}`,
    row,
    col,
    isMine: false,
    isRevealed: false,
    isFlagged: false,
    neighborMines: 0,
  };
};

/**
 * 位置が有効かどうかをチェック
 */
export const isValidPosition = (row: number, col: number): boolean => {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
};
```

### 6.2 utils/boardUtils.ts

```typescript
import type { Cell } from '@/types/game';
import { BOARD_SIZE, DIRECTIONS } from '@/constants/game';
import { createEmptyCell, isValidPosition } from './cellUtils';

/**
 * 空のボードを作成
 */
export const createEmptyBoard = (): Cell[][] => {
  const board: Cell[][] = [];

  for (let row = 0; row < BOARD_SIZE; row++) {
    const rowCells: Cell[] = [];
    for (let col = 0; col < BOARD_SIZE; col++) {
      rowCells.push(createEmptyCell(row, col));
    }
    board.push(rowCells);
  }

  return board;
};

/**
 * 爆弾を配置
 * @param board - ゲームボード
 * @param mineCount - 配置する爆弾の数
 * @param excludeRow - 除外する行（最初のクリック位置）
 * @param excludeCol - 除外する列（最初のクリック位置）
 */
export const placeMines = (
  board: Cell[][],
  mineCount: number,
  excludeRow: number,
  excludeCol: number
): void => {
  let placedMines = 0;

  while (placedMines < mineCount) {
    const row = Math.floor(Math.random() * BOARD_SIZE);
    const col = Math.floor(Math.random() * BOARD_SIZE);

    // 既に爆弾がある、または除外位置の場合はスキップ
    if (board[row][col].isMine || (row === excludeRow && col === excludeCol)) {
      continue;
    }

    board[row][col].isMine = true;
    placedMines++;
  }
};

/**
 * 全セルの周囲爆弾数を計算
 */
export const calculateAllNeighborMines = (board: Cell[][]): void => {
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (!board[row][col].isMine) {
        board[row][col].neighborMines = calculateNeighborMines(board, row, col);
      }
    }
  }
};

/**
 * 指定セルの周囲爆弾数を計算
 */
export const calculateNeighborMines = (
  board: Cell[][],
  row: number,
  col: number
): number => {
  let count = 0;

  for (const [dr, dc] of DIRECTIONS) {
    const newRow = row + dr;
    const newCol = col + dc;

    if (isValidPosition(newRow, newCol) && board[newRow][newCol].isMine) {
      count++;
    }
  }

  return count;
};

/**
 * ランダムな爆弾数を生成
 */
export const generateRandomMineCount = (): number => {
  return Math.floor(Math.random() * (MAX_MINES - MIN_MINES + 1)) + MIN_MINES;
};
```

### 6.3 utils/gameLogic.ts

```typescript
import type { Cell, GameState } from '@/types/game';
import { DIRECTIONS, TOTAL_CELLS } from '@/constants/game';
import { isValidPosition } from './cellUtils';

/**
 * セルを開示（連鎖開示含む）
 */
export const revealCell = (board: Cell[][], row: number, col: number): number => {
  if (!isValidPosition(row, col)) return 0;

  const cell = board[row][col];

  // 既に開示済み、またはフラグ付きの場合は何もしない
  if (cell.isRevealed || cell.isFlagged) return 0;

  // セルを開示
  cell.isRevealed = true;
  let revealedCount = 1;

  // 周囲に爆弾がない場合、連鎖開示
  if (cell.neighborMines === 0 && !cell.isMine) {
    for (const [dr, dc] of DIRECTIONS) {
      revealedCount += revealCell(board, row + dr, col + dc);
    }
  }

  return revealedCount;
};

/**
 * 勝利判定
 */
export const checkWin = (gameState: GameState): boolean => {
  const { board, mineCount, revealedCount } = gameState;
  const safeCount = TOTAL_CELLS - mineCount;
  return revealedCount === safeCount;
};

/**
 * 全ての爆弾を表示（ゲームオーバー時）
 */
export const revealAllMines = (board: Cell[][]): void => {
  for (const row of board) {
    for (const cell of row) {
      if (cell.isMine) {
        cell.isRevealed = true;
      }
    }
  }
};
```

## 7. カスタムフック設計

### 7.1 hooks/useTimer.ts

```typescript
import { useState, useEffect, useRef } from 'react';

export const useTimer = (isRunning: boolean) => {
  const [elapsedTime, setElapsedTime] = useState(0);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (isRunning) {
      if (startTimeRef.current === null) {
        startTimeRef.current = Date.now();
      }

      const interval = setInterval(() => {
        if (startTimeRef.current !== null) {
          const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
          setElapsedTime(elapsed);
        }
      }, 1000);

      return () => clearInterval(interval);
    } else {
      startTimeRef.current = null;
    }
  }, [isRunning]);

  const resetTimer = () => {
    setElapsedTime(0);
    startTimeRef.current = null;
  };

  return { elapsedTime, resetTimer };
};
```

### 7.2 hooks/useGameState.ts

```typescript
import { useState, useCallback } from 'react';
import type { GameState, Cell } from '@/types/game';
import {
  createEmptyBoard,
  placeMines,
  calculateAllNeighborMines,
  generateRandomMineCount,
} from '@/utils/boardUtils';
import { revealCell, checkWin, revealAllMines } from '@/utils/gameLogic';

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(() => ({
    board: createEmptyBoard(),
    status: 'idle',
    mineCount: generateRandomMineCount(),
    flagCount: 0,
    revealedCount: 0,
    startTime: null,
    elapsedTime: 0,
    isFirstClick: true,
  }));

  // セルクリック処理
  const handleCellClick = useCallback((row: number, col: number) => {
    setGameState((prev) => {
      // ゲーム終了後はクリック無効
      if (prev.status === 'won' || prev.status === 'lost') {
        return prev;
      }

      const newBoard = prev.board.map(r => r.map(c => ({ ...c })));
      const cell = newBoard[row][col];

      // フラグ付きセルは開けない
      if (cell.isFlagged) {
        return prev;
      }

      // 初回クリック時に爆弾を配置
      if (prev.isFirstClick) {
        placeMines(newBoard, prev.mineCount, row, col);
        calculateAllNeighborMines(newBoard);
      }

      // 爆弾を踏んだ場合
      if (cell.isMine) {
        revealAllMines(newBoard);
        return {
          ...prev,
          board: newBoard,
          status: 'lost' as const,
          isFirstClick: false,
        };
      }

      // セルを開示
      const revealed = revealCell(newBoard, row, col);
      const newRevealedCount = prev.revealedCount + revealed;

      const newState = {
        ...prev,
        board: newBoard,
        status: prev.isFirstClick ? ('playing' as const) : prev.status,
        revealedCount: newRevealedCount,
        startTime: prev.isFirstClick ? Date.now() : prev.startTime,
        isFirstClick: false,
      };

      // 勝利判定
      if (checkWin(newState)) {
        return { ...newState, status: 'won' as const };
      }

      return newState;
    });
  }, []);

  // セル右クリック処理（フラグ）
  const handleCellRightClick = useCallback((row: number, col: number) => {
    setGameState((prev) => {
      // ゲーム終了後は右クリック無効
      if (prev.status === 'won' || prev.status === 'lost') {
        return prev;
      }

      const newBoard = prev.board.map(r => r.map(c => ({ ...c })));
      const cell = newBoard[row][col];

      // 開示済みセルはフラグ設置不可
      if (cell.isRevealed) {
        return prev;
      }

      // フラグのトグル
      cell.isFlagged = !cell.isFlagged;
      const newFlagCount = prev.flagCount + (cell.isFlagged ? 1 : -1);

      return {
        ...prev,
        board: newBoard,
        flagCount: newFlagCount,
      };
    });
  }, []);

  // ゲームリセット
  const resetGame = useCallback(() => {
    setGameState({
      board: createEmptyBoard(),
      status: 'idle',
      mineCount: generateRandomMineCount(),
      flagCount: 0,
      revealedCount: 0,
      startTime: null,
      elapsedTime: 0,
      isFirstClick: true,
    });
  }, []);

  return {
    gameState,
    handleCellClick,
    handleCellRightClick,
    resetGame,
  };
};
```

## 8. コンポーネント設計

### 8.1 App.tsx

**責務**: アプリケーション全体の状態管理とレイアウト

**状態**:
- useGameState から gameState を取得
- useTimer でタイマー管理

**構造**:
```tsx
<div className="app-container">
  <h1>マインスイーパ</h1>
  <Header
    mineCount={mineCount}
    flagCount={flagCount}
    elapsedTime={elapsedTime}
    status={status}
    onReset={resetGame}
  />
  <GameBoard
    board={board}
    onCellClick={handleCellClick}
    onCellRightClick={handleCellRightClick}
  />
  {status === 'won' && <div>クリア！</div>}
  {status === 'lost' && <div>ゲームオーバー</div>}
</div>
```

### 8.2 Header.tsx

**責務**: ゲーム情報の表示とリセットボタン

**Props**:
```typescript
interface HeaderProps {
  mineCount: number;
  flagCount: number;
  elapsedTime: number;
  status: GameStatus;
  onReset: () => void;
}
```

**構造**:
```tsx
<div className="header">
  <MineCounter mineCount={mineCount} flagCount={flagCount} />
  <ResetButton onReset={onReset} status={status} />
  <Timer elapsedTime={elapsedTime} />
</div>
```

### 8.3 MineCounter.tsx

**責務**: 残りフラグ数の表示

**Props**:
```typescript
interface MineCounterProps {
  mineCount: number;
  flagCount: number;
}
```

**表示**: `mineCount - flagCount` を3桁表示（例: 040）

### 8.4 Timer.tsx

**責務**: 経過時間の表示

**Props**:
```typescript
interface TimerProps {
  elapsedTime: number;
}
```

**表示**: 経過秒数を3桁表示（例: 120）

### 8.5 ResetButton.tsx

**責務**: ゲームリセットボタン

**Props**:
```typescript
interface ResetButtonProps {
  onReset: () => void;
  status: GameStatus;
}
```

**表示**: 状態に応じて絵文字を変更
- idle/playing: 😊
- won: 😎
- lost: 😵

### 8.6 GameBoard.tsx

**責務**: 12×12のセルグリッドを表示

**Props**:
```typescript
interface GameBoardProps {
  board: Cell[][];
  onCellClick: (row: number, col: number) => void;
  onCellRightClick: (row: number, col: number) => void;
}
```

**構造**:
```tsx
<div className="game-board grid grid-cols-12">
  {board.flat().map((cell) => (
    <Cell
      key={cell.id}
      cell={cell}
      onClick={() => onCellClick(cell.row, cell.col)}
      onRightClick={() => onCellRightClick(cell.row, cell.col)}
    />
  ))}
</div>
```

### 8.7 Cell.tsx

**責務**: 個別セルの表示と操作

**Props**:
```typescript
interface CellProps {
  cell: Cell;
  onClick: () => void;
  onRightClick: () => void;
}
```

**表示ロジック**:
```
if (isFlagged):
  表示: 🚩
else if (isRevealed):
  if (isMine):
    表示: 💣
  else if (neighborMines > 0):
    表示: neighborMines（色付き）
  else:
    表示: 空白
else:
  表示: 立体ボタン
```

**最適化**: `React.memo` で不要な再レンダリングを防止

## 9. スタイリング設計

### 9.1 styles/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  .cell {
    @apply w-8 h-8 flex items-center justify-center border border-gray-400
           font-bold text-sm select-none transition-colors;
  }

  .cell-hidden {
    @apply bg-gray-400 hover:bg-gray-300 cursor-pointer;
    box-shadow: inset -2px -2px 4px rgba(0, 0, 0, 0.3),
                inset 2px 2px 4px rgba(255, 255, 255, 0.5);
  }

  .cell-revealed {
    @apply bg-white cursor-default;
  }

  .cell-mine {
    @apply bg-red-200;
  }

  .cell-flagged {
    @apply bg-yellow-100;
  }
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto',
               'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans',
               'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

### 9.2 Tailwind 設定

**tailwind.config.js**:
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## 10. データフロー

### 10.1 状態の流れ

```
useGameState (App)
    ↓
GameState
    ↓
┌───────────────┬───────────────────┐
↓               ↓                   ↓
Header       GameBoard         Status Message
    ↓            ↓
┌───┬───┬───┐  Cell (144個)
↓   ↓   ↓
Mine Timer Reset
Counter  Button
```

### 10.2 イベントフロー

```
User Click
    ↓
Cell.onClick
    ↓
handleCellClick (useGameState)
    ↓
State Update
    ↓
Re-render
```

## 11. 実装順序

### Phase 1: 環境セットアップ（1時間）
1. Vite プロジェクト作成
2. 依存関係インストール
3. ESLint、Prettier 設定
4. Tailwind CSS 設定
5. フォルダ構造作成

### Phase 2: 基盤レイヤー（1時間）
1. types/game.ts
2. constants/game.ts
3. utils/cellUtils.ts
4. utils/boardUtils.ts（テスト含む）
5. utils/gameLogic.ts（テスト含む）

### Phase 3: カスタムフック（1.5時間）
1. hooks/useTimer.ts
2. hooks/useGameState.ts

### Phase 4: UI コンポーネント（2時間）
1. Cell.tsx（最小単位から）
2. GameBoard.tsx
3. MineCounter.tsx
4. Timer.tsx
5. ResetButton.tsx
6. Header.tsx
7. App.tsx（統合）

### Phase 5: スタイリング（1時間）
1. styles/index.css
2. 各コンポーネントのスタイル調整
3. ホバー、アクティブ状態の実装

### Phase 6: テストと最適化（1時間）
1. 手動テスト（全機能）
2. パフォーマンス最適化（React.memo、useCallback）
3. ESLint、型チェック
4. ビルド確認

**合計推定時間**: 7.5時間

## 12. テストケース（手動テスト）

### 基本機能
- [ ] ページが正常に表示される
- [ ] 12×12のボードが表示される
- [ ] 初回クリックで爆弾が配置される
- [ ] 安全なセルをクリックすると数字が表示される
- [ ] 空白セルをクリックすると連鎖開示される
- [ ] 爆弾をクリックするとゲームオーバーになる
- [ ] 右クリックでフラグが設置される
- [ ] フラグを右クリックすると解除される
- [ ] フラグ付きセルは左クリックで開けない
- [ ] 全ての安全なセルを開くとクリアになる
- [ ] リセットボタンで新しいゲームが始まる

### UI/UX
- [ ] 未開示セルが立体的に見える
- [ ] 開示済みセルが平面に見える
- [ ] ホバー時にカーソルが変化する
- [ ] 数字の色が正しく表示される（1=青、2=緑、など）
- [ ] 残りフラグ数が正しく表示される
- [ ] タイマーが正しくカウントアップする
- [ ] ゲーム終了後タイマーが停止する
- [ ] リセットボタンの絵文字が状態に応じて変化する

### エッジケース
- [ ] 最初のクリック位置に爆弾が配置されない
- [ ] ボードの端のセルをクリックしてもエラーにならない
- [ ] 爆弾数が上限（80個）でも正常に動作する
- [ ] 爆弾数が下限（1個）でも正常に動作する
- [ ] 右クリックメニューが表示されない

## 13. 最適化ポイント

### React 最適化
- `React.memo` を Cell コンポーネントに適用
- `useCallback` でイベントハンドラーをメモ化
- `useMemo` で計算結果をメモ化（必要な場合）

### パフォーマンス
- 連鎖開示は一度の状態更新で完了
- 不要な再レンダリングを防止
- ボードのディープコピーを最小限に

## 14. 既知の制限事項

- デスクトップ環境のみ対応（モバイル未対応）
- 日本語UIのみ
- ダークモード未対応
- キーボード操作未対応
- アクセシビリティ対応最小限

## 15. 将来の拡張に向けた考慮

- 状態管理を Context API に移行しやすい設計
- 難易度設定を追加しやすいよう BOARD_SIZE を定数化
- LocalStorage 連携を追加しやすいカスタムフック設計

## 16. まとめ

本設計書に従って実装することで、以下を実現します：

1. **構造的なコード**: 明確な責任分離とモジュール化
2. **保守性**: 型安全で読みやすいコード
3. **拡張性**: 将来の機能追加に対応しやすい設計
4. **パフォーマンス**: 最適化された再レンダリング

次のステップとして `tasklist.md` を作成し、具体的なタスクに分解します。
