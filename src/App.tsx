import { useEffect } from 'react';
import { useTetris } from './hooks/useTetris';
import { GameBoard } from './components/GameBoard';
import { NextPiece } from './components/NextPiece';
import { GameInfo } from './components/GameInfo';
import { Controls } from './components/Controls';
import './App.css';

function App() {
  const {
    gameState,
    movePiece,
    rotateCurrentPiece,
    hardDrop,
    pauseGame,
    resetGame
  } = useTetris();

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameState.isGameOver) {
        if (e.key === 'Enter' || e.key === ' ') {
          resetGame();
        }
        return;
      }

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          movePiece('left');
          break;
        case 'ArrowRight':
          e.preventDefault();
          movePiece('right');
          break;
        case 'ArrowDown':
          e.preventDefault();
          movePiece('down');
          break;
        case 'ArrowUp':
        case ' ':
          e.preventDefault();
          rotateCurrentPiece();
          break;
        case 'Enter':
          e.preventDefault();
          hardDrop();
          break;
        case 'p':
        case 'P':
          e.preventDefault();
          pauseGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState.isGameOver, movePiece, rotateCurrentPiece, hardDrop, pauseGame, resetGame]);

  return (
    <div className="app">
      <div className="app-header">
        <h1>Tetris</h1>
      </div>
      
      <div className="game-container">
        <div className="game-main">
          <div className="game-board-wrapper">
            <GameBoard
              board={gameState.board}
              currentPiece={gameState.currentPiece}
              currentPosition={gameState.currentPosition}
            />
          </div>
        </div>

        <div className="game-sidebar">
          <GameInfo
            gameState={gameState}
            onPause={pauseGame}
            onReset={resetGame}
          />
          
          <NextPiece piece={gameState.nextPiece} />
          
          <Controls />
        </div>
      </div>
    </div>
  );
}

export default App;
