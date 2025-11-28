import React from 'react';
import { useGameState } from '@/hooks/useGameState';
import { useTimer } from '@/hooks/useTimer';
import { Header } from './Header';
import { GameBoard } from './GameBoard';

const App: React.FC = () => {
  const { gameState, handleCellClick, handleCellRightClick, resetGame } = useGameState();
  const { elapsedTime, resetTimer } = useTimer(gameState.status === 'playing');

  const handleReset = () => {
    resetGame();
    resetTimer();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-4xl font-bold mb-4">マインスイーパ</h1>

      <div className="inline-block">
        <Header
          mineCount={gameState.mineCount}
          flagCount={gameState.flagCount}
          elapsedTime={elapsedTime}
          status={gameState.status}
          onReset={handleReset}
        />

        <GameBoard
          board={gameState.board}
          onCellClick={handleCellClick}
          onCellRightClick={handleCellRightClick}
        />
      </div>

      {gameState.status === 'won' && (
        <div className="mt-4 text-2xl font-bold text-green-600">
          🎉 クリア！おめでとうございます！
        </div>
      )}

      {gameState.status === 'lost' && (
        <div className="mt-4 text-2xl font-bold text-red-600">
          💥 ゲームオーバー
        </div>
      )}

      <div className="mt-4 text-sm text-gray-600">
        <p>左クリック: セルを開く</p>
        <p>右クリック: フラグを設置/解除</p>
      </div>
    </div>
  );
};

export default App;
