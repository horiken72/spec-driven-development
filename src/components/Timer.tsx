import React from 'react';

interface TimerProps {
  elapsedTime: number;
}

export const Timer: React.FC<TimerProps> = ({ elapsedTime }) => {
  const displayValue = Math.min(999, elapsedTime).toString().padStart(3, '0');

  return (
    <div className="bg-black text-red-500 font-mono text-2xl font-bold px-3 py-1 border-2 border-gray-400">
      {displayValue}
    </div>
  );
};
