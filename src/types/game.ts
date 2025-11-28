// セルの型定義
export interface Cell {
  id: string; // "row-col" 形式
  row: number; // 0-11
  col: number; // 0-11
  isMine: boolean; // 爆弾かどうか
  isRevealed: boolean; // 開示されているか
  isFlagged: boolean; // フラグが立っているか
  neighborMines: number; // 周囲の爆弾数 (0-8)
}

// ゲーム状態の型定義
export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

// ゲーム全体の状態
export interface GameState {
  board: Cell[][]; // 12x12のセル配列
  status: GameStatus; // ゲーム状態
  mineCount: number; // 爆弾総数 (1-80)
  flagCount: number; // 設置済みフラグ数
  revealedCount: number; // 開示済みセル数
  startTime: number | null; // ゲーム開始時刻（ミリ秒）
  elapsedTime: number; // 経過時間（秒）
  isFirstClick: boolean; // 最初のクリックかどうか
}
