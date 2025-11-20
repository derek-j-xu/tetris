import { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, Position, Tetromino, Direction } from '../types';
import { BOARD_WIDTH, DROP_INTERVALS } from '../constants';
import {
  createEmptyBoard,
  getRandomTetromino,
  isValidPosition,
  placePiece,
  clearLines,
  calculateScore,
  checkGameOver,
  rotatePiece
} from '../gameLogic';

const INITIAL_POSITION: Position = {
  x: Math.floor(BOARD_WIDTH / 2) - 1,
  y: 0
};

export function useTetris() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const initialPiece = getRandomTetromino();
    const nextPiece = getRandomTetromino();
    
    return {
      board: createEmptyBoard(),
      currentPiece: initialPiece,
      currentPosition: INITIAL_POSITION,
      nextPiece,
      score: 0,
      level: 0,
      lines: 0,
      isGameOver: false,
      isPaused: false
    };
  });

  const dropIntervalRef = useRef<number | null>(null);
  const lastDropTimeRef = useRef<number>(Date.now());

  const spawnNewPiece = useCallback((nextPiece: Tetromino): Tetromino => {
    return getRandomTetromino();
  }, []);

  const movePiece = useCallback((direction: Direction) => {
    setGameState(prev => {
      if (!prev.currentPiece || prev.isGameOver || prev.isPaused) return prev;

      const newPosition: Position = {
        x: prev.currentPosition.x + (direction === 'left' ? -1 : direction === 'right' ? 1 : 0),
        y: prev.currentPosition.y + (direction === 'down' ? 1 : 0)
      };

      if (isValidPosition(prev.board, prev.currentPiece, newPosition)) {
        return {
          ...prev,
          currentPosition: newPosition
        };
      }

      // If moving down and can't move, lock the piece
      if (direction === 'down') {
        const newBoard = placePiece(prev.board, prev.currentPiece, prev.currentPosition);
        const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard);
        const scoreIncrease = calculateScore(linesCleared, prev.level);
        const newLines = prev.lines + linesCleared;
        const newLevel = Math.floor(newLines / 10);
        
        const nextPiece = prev.nextPiece || getRandomTetromino();
        const newCurrentPiece = nextPiece;
        const newCurrentPosition: Position = {
          x: Math.floor(BOARD_WIDTH / 2) - 1,
          y: 0
        };

        // Check game over
        const gameOver = checkGameOver(clearedBoard, newCurrentPiece, newCurrentPosition);

        return {
          ...prev,
          board: clearedBoard,
          currentPiece: gameOver ? null : newCurrentPiece,
          currentPosition: newCurrentPosition,
          nextPiece: gameOver ? null : spawnNewPiece(nextPiece),
          score: prev.score + scoreIncrease,
          level: newLevel,
          lines: newLines,
          isGameOver: gameOver
        };
      }

      return prev;
    });
  }, [spawnNewPiece]);

  const rotateCurrentPiece = useCallback(() => {
    setGameState(prev => {
      if (!prev.currentPiece || prev.isGameOver || prev.isPaused) return prev;

      const rotated = rotatePiece(prev.currentPiece);
      
      if (isValidPosition(prev.board, rotated, prev.currentPosition)) {
        return {
          ...prev,
          currentPiece: rotated
        };
      }

      // Try wall kicks
      const offsets = [
        { x: -1, y: 0 },
        { x: 1, y: 0 },
        { x: 0, y: -1 },
        { x: -1, y: -1 },
        { x: 1, y: -1 }
      ];

      for (const offset of offsets) {
        const newPosition: Position = {
          x: prev.currentPosition.x + offset.x,
          y: prev.currentPosition.y + offset.y
        };

        if (isValidPosition(prev.board, rotated, newPosition)) {
          return {
            ...prev,
            currentPiece: rotated,
            currentPosition: newPosition
          };
        }
      }

      return prev;
    });
  }, []);

  const hardDrop = useCallback(() => {
    setGameState(prev => {
      if (!prev.currentPiece || prev.isGameOver || prev.isPaused) return prev;

      let dropPosition = { ...prev.currentPosition };
      
      while (isValidPosition(prev.board, prev.currentPiece, {
        ...dropPosition,
        y: dropPosition.y + 1
      })) {
        dropPosition.y++;
      }

      const newBoard = placePiece(prev.board, prev.currentPiece, dropPosition);
      const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard);
      const scoreIncrease = calculateScore(linesCleared, prev.level);
      const newLines = prev.lines + linesCleared;
      const newLevel = Math.floor(newLines / 10);
      
      const nextPiece = prev.nextPiece || getRandomTetromino();
      const newCurrentPiece = nextPiece;
      const newCurrentPosition: Position = {
        x: Math.floor(BOARD_WIDTH / 2) - 1,
        y: 0
      };

      const gameOver = checkGameOver(clearedBoard, newCurrentPiece, newCurrentPosition);

      return {
        ...prev,
        board: clearedBoard,
        currentPiece: gameOver ? null : newCurrentPiece,
        currentPosition: newCurrentPosition,
        nextPiece: gameOver ? null : spawnNewPiece(nextPiece),
        score: prev.score + scoreIncrease,
        level: newLevel,
        lines: newLines,
        isGameOver: gameOver
      };
    });
  }, [spawnNewPiece]);

  const pauseGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isPaused: !prev.isPaused
    }));
  }, []);

  const resetGame = useCallback(() => {
    const initialPiece = getRandomTetromino();
    const nextPiece = getRandomTetromino();
    
    setGameState({
      board: createEmptyBoard(),
      currentPiece: initialPiece,
      currentPosition: INITIAL_POSITION,
      nextPiece,
      score: 0,
      level: 0,
      lines: 0,
      isGameOver: false,
      isPaused: false
    });
  }, []);

  // Game loop
  useEffect(() => {
    if (gameState.isGameOver || gameState.isPaused) {
      if (dropIntervalRef.current) {
        clearInterval(dropIntervalRef.current);
        dropIntervalRef.current = null;
      }
      return;
    }

    const dropInterval = DROP_INTERVALS[Math.min(gameState.level, DROP_INTERVALS.length - 1)];
    
    const interval = setInterval(() => {
      movePiece('down');
    }, dropInterval);

    dropIntervalRef.current = interval;

    return () => {
      if (dropIntervalRef.current) {
        clearInterval(dropIntervalRef.current);
      }
    };
  }, [gameState.level, gameState.isGameOver, gameState.isPaused, movePiece]);

  return {
    gameState,
    movePiece,
    rotateCurrentPiece,
    hardDrop,
    pauseGame,
    resetGame
  };
}
