import { Board, Position, Tetromino, Cell } from './types';
import { BOARD_WIDTH, BOARD_HEIGHT, TETROMINOES, SCORE_VALUES, COLORS } from './constants';

export function createEmptyBoard(): Board {
  return Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null));
}

export function getRandomTetromino(): Tetromino {
  const pieces = Object.values(TETROMINOES);
  return pieces[Math.floor(Math.random() * pieces.length)];
}

export function rotatePiece(piece: Tetromino): Tetromino {
  const rows = piece.shape.length;
  const cols = piece.shape[0].length;
  const rotated: number[][] = Array(cols).fill(null).map(() => Array(rows).fill(0));

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      rotated[j][rows - 1 - i] = piece.shape[i][j];
    }
  }

  return {
    shape: rotated,
    color: piece.color
  };
}

export function isValidPosition(
  board: Board,
  piece: Tetromino,
  position: Position
): boolean {
  const { shape } = piece;
  const { x, y } = position;

  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col]) {
        const newX = x + col;
        const newY = y + row;

        // Check boundaries
        if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
          return false;
        }

        // Check if position is above the board (allowed during placement)
        if (newY < 0) {
          continue;
        }

        // Check collision with existing pieces
        if (board[newY][newX] !== null) {
          return false;
        }
      }
    }
  }

  return true;
}

export function placePiece(
  board: Board,
  piece: Tetromino,
  position: Position
): Board {
  const newBoard = board.map(row => [...row]);
  const { shape, color } = piece;
  const colorIndex = COLORS.indexOf(color);

  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col]) {
        const newX = position.x + col;
        const newY = position.y + row;

        if (newY >= 0 && newY < BOARD_HEIGHT && newX >= 0 && newX < BOARD_WIDTH) {
          newBoard[newY][newX] = colorIndex >= 0 ? colorIndex : 0;
        }
      }
    }
  }

  return newBoard;
}

export function clearLines(board: Board): { newBoard: Board; linesCleared: number } {
  const newBoard: Board = [];
  let linesCleared = 0;

  for (let row = BOARD_HEIGHT - 1; row >= 0; row--) {
    const isFullLine = board[row].every(cell => cell !== null);
    
    if (!isFullLine) {
      newBoard.unshift([...board[row]]);
    } else {
      linesCleared++;
    }
  }

  // Add empty rows at the top
  while (newBoard.length < BOARD_HEIGHT) {
    newBoard.unshift(Array(BOARD_WIDTH).fill(null));
  }

  return { newBoard, linesCleared };
}

export function calculateScore(linesCleared: number, level: number): number {
  if (linesCleared === 0) return 0;
  
  const baseScore = 
    linesCleared === 1 ? SCORE_VALUES.SINGLE :
    linesCleared === 2 ? SCORE_VALUES.DOUBLE :
    linesCleared === 3 ? SCORE_VALUES.TRIPLE :
    SCORE_VALUES.TETRIS;

  return baseScore * (level + 1);
}

export function checkGameOver(board: Board, piece: Tetromino, position: Position): boolean {
  // Check if the piece can be placed at the starting position
  return !isValidPosition(board, piece, position);
}
