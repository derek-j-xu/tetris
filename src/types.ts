export type Cell = number | null;
export type Board = Cell[][];

export interface Position {
  x: number;
  y: number;
}

export interface Tetromino {
  shape: number[][];
  color: string;
}

export interface GameState {
  board: Board;
  currentPiece: Tetromino | null;
  currentPosition: Position;
  nextPiece: Tetromino | null;
  score: number;
  level: number;
  lines: number;
  isGameOver: boolean;
  isPaused: boolean;
}

export type Direction = 'left' | 'right' | 'down';
