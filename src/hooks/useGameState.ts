import { useState, useCallback } from 'react';
import type { GameState } from '@/types/game';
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

      const newBoard = prev.board.map((r) => r.map((c) => ({ ...c })));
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

      const newBoard = prev.board.map((r) => r.map((c) => ({ ...c })));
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
