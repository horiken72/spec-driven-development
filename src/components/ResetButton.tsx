import React from 'react';
import type { GameStatus } from '@/types/game';

interface ResetButtonProps {
  onReset: () => void;
  status: GameStatus;
}

export const ResetButton: React.FC<ResetButtonProps> = ({ onReset, status }) => {
  const getEmoji = () => {
    switch (status) {
      case 'won':
        return '😎';
      case 'lost':
        return '😵';
      default:
        return '😊';
    }
  };

  return (
    <button
      onClick={onReset}
      className="text-3xl bg-gray-300 hover:bg-gray-200 active:bg-gray-400 border-2 border-gray-400 px-3 py-1 transition-colors"
      aria-label="ゲームをリセット"
    >
      {getEmoji()}
    </button>
  );
};
