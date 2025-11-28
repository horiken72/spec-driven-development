import React from 'react';
import type { GameStatus } from '@/types/game';
import { MineCounter } from './MineCounter';
import { Timer } from './Timer';
import { ResetButton } from './ResetButton';

interface HeaderProps {
  mineCount: number;
  flagCount: number;
  elapsedTime: number;
  status: GameStatus;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  mineCount,
  flagCount,
  elapsedTime,
  status,
  onReset,
}) => {
  return (
    <div className="flex items-center justify-between bg-gray-400 border-4 border-gray-600 p-2 mb-2 w-full">
      <MineCounter mineCount={mineCount} flagCount={flagCount} />
      <ResetButton onReset={onReset} status={status} />
      <Timer elapsedTime={elapsedTime} />
    </div>
  );
};
