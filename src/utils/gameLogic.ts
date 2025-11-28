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
  const { mineCount, revealedCount } = gameState;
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
