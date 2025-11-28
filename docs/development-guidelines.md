# 開発ガイドライン: マインスイーパ

## 1. 概要

本ドキュメントでは、マインスイーパプロジェクトにおけるコーディング規約、命名規則、スタイリング規約、テスト規約、Git規約を定義します。
すべての開発者はこのガイドラインに従ってコードを記述してください。

## 2. コーディング規約

### 2.1 TypeScript 規約

#### 型定義
```typescript
// ✅ Good: 明示的な型定義
interface CellProps {
  cell: Cell;
  onClick: () => void;
  onRightClick: () => void;
}

// ❌ Bad: any の使用
interface CellProps {
  cell: any;
  onClick: any;
}
```

#### 型アノテーション
```typescript
// ✅ Good: 関数の引数と戻り値に型を明示
const calculateNeighborMines = (board: Cell[][], row: number, col: number): number => {
  // 実装
  return count;
};

// ❌ Bad: 型アノテーションなし
const calculateNeighborMines = (board, row, col) => {
  // 実装
  return count;
};
```

#### null/undefined の扱い
```typescript
// ✅ Good: Optional Chaining と Nullish Coalescing
const startTime = gameState.startTime ?? Date.now();
const cellValue = board?.[row]?.[col];

// ❌ Bad: 曖昧なチェック
const startTime = gameState.startTime || Date.now();
```

#### 型ガード
```typescript
// ✅ Good: 型ガードを使用
const isMineCell = (cell: Cell): boolean => {
  return cell.isMine === true;
};

// ✅ Good: 型アサーションは最小限
const element = document.getElementById('root') as HTMLElement;
```

### 2.2 React 規約

#### 関数コンポーネント
```typescript
// ✅ Good: React.FC を使用
export const Cell: React.FC<CellProps> = ({ cell, onClick, onRightClick }) => {
  return (
    <div className="cell" onClick={onClick} onContextMenu={onRightClick}>
      {/* 内容 */}
    </div>
  );
};

// ❌ Bad: 型定義なし
export const Cell = ({ cell, onClick, onRightClick }) => {
  // 実装
};
```

#### Hooks の使用
```typescript
// ✅ Good: 依存配列を適切に指定
useEffect(() => {
  if (gameState.status === 'playing' && gameState.startTime) {
    const interval = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - gameState.startTime!) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }
}, [gameState.status, gameState.startTime]);

// ❌ Bad: 依存配列の省略または不適切な指定
useEffect(() => {
  // 実装
}); // 依存配列なし
```

#### イベントハンドラー
```typescript
// ✅ Good: useCallback で最適化
const handleCellClick = useCallback((row: number, col: number) => {
  if (gameState.status !== 'playing' && gameState.status !== 'idle') return;
  // 処理
}, [gameState]);

// ✅ Good: イベントハンドラーの命名は handle で始まる
const handleReset = () => {
  // 処理
};
```

#### 条件付きレンダリング
```typescript
// ✅ Good: 明示的な条件分岐
{cell.isRevealed && cell.isMine && <span>💣</span>}
{cell.isRevealed && !cell.isMine && cell.neighborMines > 0 && (
  <span>{cell.neighborMines}</span>
)}

// ✅ Good: 早期リターン
if (!cell.isRevealed && cell.isFlagged) {
  return <span>🚩</span>;
}
```

### 2.3 コードスタイル

#### インデント
- スペース 2 つ
- タブは使用しない

#### 行の長さ
- 最大 100 文字を推奨
- 超える場合は適切に改行

#### セミコロン
```typescript
// ✅ Good: セミコロンを使用
const boardSize = 12;
const cell = board[row][col];
```

#### クォート
```typescript
// ✅ Good: シングルクォートを使用
const message = 'Game Over';
const className = 'cell revealed';

// 例外: JSX の属性はダブルクォート
<div className="cell" />
```

#### 空行
```typescript
// ✅ Good: 論理的なブロックを空行で区切る
const createEmptyBoard = (): Cell[][] => {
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
```

### 2.4 関数とメソッド

#### 純粋関数の推奨
```typescript
// ✅ Good: 純粋関数（副作用なし）
const calculateNeighborMines = (board: Cell[][], row: number, col: number): number => {
  let count = 0;
  // 計算処理
  return count;
};

// ❌ Bad: 副作用のある関数（可能な限り避ける）
let globalCount = 0;
const incrementGlobalCount = () => {
  globalCount++; // グローバル変数を変更
};
```

#### 関数の長さ
- 1 つの関数は 50 行以内を推奨
- 複雑な処理は小さな関数に分割

#### アロー関数
```typescript
// ✅ Good: アロー関数を使用
const add = (a: number, b: number): number => a + b;

// ✅ Good: 複数行の場合
const revealCell = (board: Cell[][], row: number, col: number): void => {
  if (!isValidPosition(row, col)) return;
  if (board[row][col].isRevealed) return;
  // 処理
};
```

## 3. 命名規則

### 3.1 変数名

| 種類 | 規則 | 例 |
|------|------|-----|
| 通常の変数 | camelCase | `mineCount`, `isRevealed` |
| 定数 | UPPER_SNAKE_CASE | `BOARD_SIZE`, `MAX_MINES` |
| Boolean 変数 | is/has/can で始まる | `isRevealed`, `hasMine`, `canReveal` |
| プライベート変数 | _ で始まる（使用頻度は低い） | `_internalState` |

```typescript
// ✅ Good
const mineCount = 40;
const isGameOver = false;
const hasWon = checkWin(board);
const BOARD_SIZE = 12;

// ❌ Bad
const MineCount = 40; // PascalCase は避ける
const gameover = false; // 複合語は camelCase
const BoardSize = 12; // 定数は UPPER_SNAKE_CASE
```

### 3.2 関数名

| 種類 | 規則 | 例 |
|------|------|-----|
| 通常の関数 | camelCase（動詞で始まる） | `createBoard`, `revealCell` |
| イベントハンドラー | handle で始まる | `handleCellClick`, `handleReset` |
| Boolean を返す関数 | is/has/can で始まる | `isValidPosition`, `hasWon` |
| カスタム Hook | use で始まる | `useGameState`, `useTimer` |

```typescript
// ✅ Good
const createEmptyBoard = (): Cell[][] => { /* */ };
const revealCell = (row: number, col: number): void => { /* */ };
const isValidPosition = (row: number, col: number): boolean => { /* */ };
const handleCellClick = () => { /* */ };
const useGameState = () => { /* */ };

// ❌ Bad
const board = (): Cell[][] => { /* */ }; // 動詞がない
const cellClick = () => { /* */ }; // handle がない
const validPosition = (): boolean => { /* */ }; // is がない
```

### 3.3 コンポーネント名

```typescript
// ✅ Good: PascalCase
export const GameBoard: React.FC<GameBoardProps> = () => { /* */ };
export const Cell: React.FC<CellProps> = () => { /* */ };
export const MineCounter: React.FC<MineCounterProps> = () => { /* */ };

// ❌ Bad
export const gameBoard = () => { /* */ }; // camelCase は避ける
export const game_board = () => { /* */ }; // snake_case は避ける
```

### 3.4 型・インターフェース名

```typescript
// ✅ Good: PascalCase
interface Cell {
  id: string;
  row: number;
  col: number;
}

type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

interface GameState {
  board: Cell[][];
  status: GameStatus;
}

// ✅ Good: Props は型名 + Props
interface CellProps {
  cell: Cell;
  onClick: () => void;
}

// ❌ Bad
interface cell { /* */ } // 小文字は避ける
interface ICell { /* */ } // I プレフィックスは避ける（TypeScript では非推奨）
```

### 3.5 ファイル名

| ファイルタイプ | 規則 | 例 |
|--------------|------|-----|
| コンポーネント | PascalCase.tsx | `GameBoard.tsx`, `Cell.tsx` |
| Hook | usePascalCase.ts | `useGameState.ts`, `useTimer.ts` |
| ユーティリティ | camelCase.ts | `boardUtils.ts`, `gameLogic.ts` |
| 型定義 | camelCase.ts | `game.ts`, `cell.ts` |
| 定数 | camelCase.ts | `game.ts`, `colors.ts` |

## 4. スタイリング規約

### 4.1 Tailwind CSS の使用

#### クラス名の順序
```tsx
// ✅ Good: レイアウト → サイズ → 装飾 の順序
<div className="flex items-center justify-center w-12 h-12 bg-gray-300 border border-gray-400 rounded">
  {/* 内容 */}
</div>

// 推奨順序:
// 1. レイアウト (flex, grid, absolute, etc.)
// 2. サイズ (w-, h-, p-, m-, etc.)
// 3. 装飾 (bg-, text-, border-, etc.)
// 4. インタラクション (hover:, focus:, etc.)
```

#### 条件付きクラス
```tsx
// ✅ Good: 条件付きクラスの使用
<div
  className={`
    cell w-8 h-8 border
    ${cell.isRevealed ? 'bg-white' : 'bg-gray-400'}
    ${cell.isFlagged ? 'text-red-500' : ''}
    ${!cell.isRevealed ? 'hover:bg-gray-300 cursor-pointer' : ''}
  `.trim()}
>
  {/* 内容 */}
</div>

// ✅ Good: clsx や classnames ライブラリの使用も可
// ただし、初回実装では不要（依存関係を最小限にする）
```

#### カスタムクラスの定義
```css
/* src/styles/index.css */

/* ✅ Good: @apply を使用して再利用可能なクラスを定義 */
@layer components {
  .cell {
    @apply w-8 h-8 flex items-center justify-center border border-gray-400 font-bold select-none;
  }

  .cell-revealed {
    @apply bg-white cursor-default;
  }

  .cell-hidden {
    @apply bg-gray-400 hover:bg-gray-300 cursor-pointer;
  }

  .cell-flagged {
    @apply bg-yellow-100;
  }
}
```

### 4.2 レスポンシブデザイン

```tsx
// ✅ Good: Tailwind のブレークポイントを使用
<div className="w-full max-w-md mx-auto p-4 sm:p-6 md:p-8">
  {/* 内容 */}
</div>

// ブレークポイント:
// sm: 640px
// md: 768px
// lg: 1024px
// xl: 1280px
```

### 4.3 色の使用

```typescript
// ✅ Good: 定数で色を定義
export const CELL_COLORS = {
  1: 'text-blue-600',
  2: 'text-green-600',
  3: 'text-red-600',
  4: 'text-blue-900',
  5: 'text-red-900',
  6: 'text-teal-600',
  7: 'text-black',
  8: 'text-gray-600',
} as const;

// コンポーネントで使用
<span className={CELL_COLORS[cell.neighborMines]}>
  {cell.neighborMines}
</span>
```

## 5. コメント規約

### 5.1 コメントの原則
- コードを読めば分かることはコメントしない
- 「なぜ」そうするかを説明する（「何を」するかではない）
- 複雑なアルゴリズムや非自明なロジックにはコメントを付ける

### 5.2 関数のドキュメンテーション

```typescript
/**
 * ボード上の指定位置に爆弾を配置する
 *
 * @param board - ゲームボード
 * @param mineCount - 配置する爆弾の数
 * @param excludeRow - 配置を除外する行（最初のクリック位置）
 * @param excludeCol - 配置を除外する列（最初のクリック位置）
 */
const placeMines = (
  board: Cell[][],
  mineCount: number,
  excludeRow: number,
  excludeCol: number
): void => {
  // 実装
};
```

### 5.3 インラインコメント

```typescript
// ✅ Good: 非自明なロジックに説明
// 最初のクリック位置には爆弾を配置しない（ゲーム性の向上のため）
if (row === excludeRow && col === excludeCol) {
  continue;
}

// ❌ Bad: 自明なことをコメント
// 爆弾数をインクリメント
mineCount++;
```

### 5.4 TODO コメント

```typescript
// TODO: パフォーマンス改善 - 連鎖開示を最適化
// TODO: [FUTURE] 難易度選択機能の追加
// FIXME: エッジケースのバグ修正が必要
```

## 6. エラーハンドリング

### 6.1 バリデーション

```typescript
// ✅ Good: 早期リターンでバリデーション
const revealCell = (board: Cell[][], row: number, col: number): void => {
  if (!isValidPosition(row, col)) {
    console.warn(`Invalid position: (${row}, ${col})`);
    return;
  }

  if (board[row][col].isRevealed) {
    return;
  }

  // メイン処理
};
```

### 6.2 型ガード

```typescript
// ✅ Good: 型ガードで安全性を確保
const getCellAt = (board: Cell[][], row: number, col: number): Cell | null => {
  if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) {
    return null;
  }
  return board[row][col];
};
```

## 7. テスト規約（将来の拡張）

初回実装ではテストは対象外ですが、将来的には以下の規約に従います。

### 7.1 テストファイルの配置
```
src/
├── components/
│   ├── Cell.tsx
│   └── Cell.test.tsx
├── utils/
│   ├── boardUtils.ts
│   └── boardUtils.test.ts
```

### 7.2 テストの命名
```typescript
describe('boardUtils', () => {
  describe('createEmptyBoard', () => {
    it('should create a 12x12 board', () => {
      // テスト
    });

    it('should initialize all cells as not revealed', () => {
      // テスト
    });
  });
});
```

## 8. Git 規約

### 8.1 ブランチ戦略

#### ブランチ命名
```
main                           # 本番環境
develop                        # 開発環境（オプション）
feature/YYYYMMDD-機能名         # 機能開発
fix/YYYYMMDD-バグ名            # バグ修正
```

**例**:
```
feature/20250128-initial-implementation
feature/20250201-add-timer
fix/20250205-cell-click-bug
```

### 8.2 コミットメッセージ

#### フォーマット
```
<type>: <subject>

<body>

<footer>
```

#### Type の種類
| Type | 説明 |
|------|------|
| feat | 新機能 |
| fix | バグ修正 |
| docs | ドキュメント変更 |
| style | コードフォーマット（機能に影響なし） |
| refactor | リファクタリング |
| test | テスト追加・修正 |
| chore | ビルド、設定ファイルの変更 |

#### 例
```
feat: セルの開示機能を実装

- 左クリックでセルを開示
- 爆弾を踏んだ場合はゲームオーバー
- 連鎖開示のロジックを実装

Closes #123
```

```
fix: フラグ設置時のカウンター更新バグを修正

右クリックでフラグを解除した際にカウンターが更新されない
問題を修正。
```

### 8.3 コミットの粒度
- 1 つのコミットは 1 つの論理的な変更
- 機能追加とリファクタリングは別コミット
- WIP コミットは避ける（完成してからコミット）

### 8.4 プルリクエスト

#### PR タイトル
```
[feat] セルの開示機能を実装
[fix] フラグ設置バグを修正
[docs] README を更新
```

#### PR 説明テンプレート
```markdown
## 概要
何を変更したか簡潔に説明

## 変更内容
- 変更点 1
- 変更点 2

## テスト
- [ ] 動作確認済み
- [ ] ESLint エラーなし
- [ ] 型チェック通過

## スクリーンショット（必要に応じて）
```

## 9. コードレビュー規約

### 9.1 レビュー観点
- [ ] 仕様通りに実装されているか
- [ ] TypeScript の型が適切に定義されているか
- [ ] 命名規則に従っているか
- [ ] パフォーマンスに問題はないか
- [ ] セキュリティリスクはないか
- [ ] テストは十分か（テスト実装時）

### 9.2 レビューコメント
```
// ✅ Good: 建設的なフィードバック
"useCallback を使うことで、不要な再レンダリングを防げます"

// ✅ Good: 質問形式
"この条件分岐は本当に必要でしょうか？"

// ❌ Bad: 批判的
"このコードは悪い"
```

## 10. パフォーマンス規約

### 10.1 React の最適化

```typescript
// ✅ Good: React.memo で最適化
export const Cell = React.memo<CellProps>(({ cell, onClick, onRightClick }) => {
  // 実装
});

// ✅ Good: useCallback でイベントハンドラーを最適化
const handleCellClick = useCallback((row: number, col: number) => {
  // 処理
}, [gameState]);

// ✅ Good: useMemo で重い計算を最適化
const remainingFlags = useMemo(() => {
  return mineCount - flagCount;
}, [mineCount, flagCount]);
```

### 10.2 アルゴリズムの効率
- 不要なループを避ける
- 早期リターンで不要な処理をスキップ
- O(n²) 以上のアルゴリズムは慎重に検討

## 11. セキュリティ規約

### 11.1 XSS 対策
```tsx
// ✅ Good: React の自動エスケープを活用
<div>{userInput}</div>

// ❌ Bad: dangerouslySetInnerHTML は使用しない
<div dangerouslySetInnerHTML={{ __html: userInput }} />
```

### 11.2 入力バリデーション
```typescript
// ✅ Good: 境界チェック
const isValidPosition = (row: number, col: number): boolean => {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
};
```

## 12. アクセシビリティ（初回実装は最小限）

```tsx
// ✅ Good: セマンティック HTML
<button onClick={handleReset} aria-label="ゲームをリセット">
  😊
</button>

// ✅ Good: alt 属性（画像使用時）
<img src="mine.png" alt="爆弾" />
```

## 13. まとめ

このガイドラインに従うことで、以下を実現します：

1. **一貫性**: チーム全体で統一されたコードスタイル
2. **可読性**: 誰が読んでも理解しやすいコード
3. **保守性**: 将来の変更が容易なコード
4. **品質**: バグが少なく、パフォーマンスの高いコード

新しいコードを書く前に、このガイドラインを確認してください。
