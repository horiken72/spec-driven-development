import React from 'react';
import type { Cell as CellType } from '@/types/game';
import { CELL_NUMBER_COLORS } from '@/constants/game';

interface CellProps {
  cell: CellType;
  onClick: () => void;
  onRightClick: () => void;
}

export const Cell: React.FC<CellProps> = React.memo(({ cell, onClick, onRightClick }) => {
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onRightClick();
  };

  const getCellContent = () => {
    if (cell.isFlagged) {
      return <span>🚩</span>;
    }

    if (cell.isRevealed) {
      if (cell.isMine) {
        return <span>💣</span>;
      }
      if (cell.neighborMines > 0) {
        return (
          <span className={CELL_NUMBER_COLORS[cell.neighborMines]}>
            {cell.neighborMines}
          </span>
        );
      }
      return null;
    }

    return null;
  };

  const getCellClassName = () => {
    const baseClasses = 'cell w-8 h-8 flex items-center justify-center border border-gray-400 font-bold text-sm select-none transition-colors';

    if (cell.isRevealed) {
      if (cell.isMine) {
        return `${baseClasses} bg-red-200 cursor-default`;
      }
      return `${baseClasses} bg-white cursor-default`;
    }

    if (cell.isFlagged) {
      return `${baseClasses} bg-yellow-100 cursor-pointer hover:bg-yellow-200`;
    }

    return `${baseClasses} bg-gray-400 hover:bg-gray-300 cursor-pointer`;
  };

  return (
    <div
      className={getCellClassName()}
      onClick={onClick}
      onContextMenu={handleContextMenu}
      style={
        !cell.isRevealed
          ? {
              boxShadow:
                'inset -2px -2px 4px rgba(0, 0, 0, 0.3), inset 2px 2px 4px rgba(255, 255, 255, 0.5)',
            }
          : undefined
      }
    >
      {getCellContent()}
    </div>
  );
});

Cell.displayName = 'Cell';
