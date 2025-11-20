import { useMemo } from 'react';
import { Board, Tetromino, Position } from '../types';
import { BOARD_WIDTH, BOARD_HEIGHT, COLORS } from '../constants';
import { placePiece } from '../gameLogic';
import './GameBoard.css';

interface GameBoardProps {
  board: Board;
  currentPiece: Tetromino | null;
  currentPosition: Position;
}

export function GameBoard({ board, currentPiece, currentPosition }: GameBoardProps) {
  const displayBoard = useMemo(() => {
    let display = board.map(row => [...row]);

    if (currentPiece) {
      const previewBoard = placePiece(display, currentPiece, currentPosition);
      return previewBoard;
    }

    return display;
  }, [board, currentPiece, currentPosition]);

  const getCellColor = (cell: number | null): string => {
    if (cell === null) return 'transparent';
    return COLORS[cell] || COLORS[0];
  };

  return (
    <div className="game-board">
      {displayBoard.map((row, rowIndex) => (
        <div key={rowIndex} className="board-row">
          {row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className="board-cell"
              style={{
                backgroundColor: getCellColor(cell),
                border: cell !== null ? '1px solid rgba(255, 255, 255, 0.3)' : '1px solid rgba(255, 255, 255, 0.1)'
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
