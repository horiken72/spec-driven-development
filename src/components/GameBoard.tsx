import React from 'react';
import type { Cell as CellType } from '@/types/game';
import { Cell } from './Cell';

interface GameBoardProps {
  board: CellType[][];
  onCellClick: (row: number, col: number) => void;
  onCellRightClick: (row: number, col: number) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  board,
  onCellClick,
  onCellRightClick,
}) => {
  return (
    <div className="inline-block border-4 border-gray-600 bg-gray-500 p-1">
      <div className="grid grid-cols-12 gap-0">
        {board.flat().map((cell) => (
          <Cell
            key={cell.id}
            cell={cell}
            onClick={() => onCellClick(cell.row, cell.col)}
            onRightClick={() => onCellRightClick(cell.row, cell.col)}
          />
        ))}
      </div>
    </div>
  );
};
