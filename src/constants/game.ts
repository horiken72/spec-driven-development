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
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
] as const;
