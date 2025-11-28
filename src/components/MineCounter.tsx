import React from 'react';

interface MineCounterProps {
  mineCount: number;
  flagCount: number;
}

export const MineCounter: React.FC<MineCounterProps> = ({ mineCount, flagCount }) => {
  const remaining = mineCount - flagCount;
  const displayValue = Math.max(0, remaining).toString().padStart(3, '0');

  return (
    <div className="bg-black text-red-500 font-mono text-2xl font-bold px-3 py-1 border-2 border-gray-400">
      {displayValue}
    </div>
  );
};
