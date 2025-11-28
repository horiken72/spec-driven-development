import type { Cell } from '@/types/game';
import { BOARD_SIZE } from '@/constants/game';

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
