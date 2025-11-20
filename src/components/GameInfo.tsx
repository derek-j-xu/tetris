import { GameState } from '../types';
import './GameInfo.css';

interface GameInfoProps {
  gameState: GameState;
  onPause: () => void;
  onReset: () => void;
}

export function GameInfo({ gameState, onPause, onReset }: GameInfoProps) {
  return (
    <div className="game-info">
      <div className="info-section">
        <h3>Score</h3>
        <div className="info-value">{gameState.score.toLocaleString()}</div>
      </div>
      
      <div className="info-section">
        <h3>Level</h3>
        <div className="info-value">{gameState.level}</div>
      </div>
      
      <div className="info-section">
        <h3>Lines</h3>
        <div className="info-value">{gameState.lines}</div>
      </div>

      <div className="game-controls">
        <button onClick={onPause} className="control-button">
          {gameState.isPaused ? 'Resume' : 'Pause'}
        </button>
        <button onClick={onReset} className="control-button">
          New Game
        </button>
      </div>

      {gameState.isGameOver && (
        <div className="game-over">
          <h2>Game Over!</h2>
          <p>Final Score: {gameState.score.toLocaleString()}</p>
        </div>
      )}

      {gameState.isPaused && !gameState.isGameOver && (
        <div className="paused-overlay">
          <h2>Paused</h2>
        </div>
      )}
    </div>
  );
}
