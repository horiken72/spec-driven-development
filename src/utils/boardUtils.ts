import type { Cell } from '@/types/game';
import { BOARD_SIZE, DIRECTIONS, MIN_MINES, MAX_MINES } from '@/constants/game';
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
