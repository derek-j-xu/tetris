import { Tetromino } from '../types';
import './NextPiece.css';

interface NextPieceProps {
  piece: Tetromino | null;
}

export function NextPiece({ piece }: NextPieceProps) {
  if (!piece) return null;

  return (
    <div className="next-piece">
      <h3>Next</h3>
      <div className="next-piece-grid">
        {piece.shape.map((row, rowIndex) => (
          <div key={rowIndex} className="next-piece-row">
            {row.map((cell, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className="next-piece-cell"
                style={{
                  backgroundColor: cell ? piece.color : 'transparent',
                  border: cell ? '1px solid rgba(255, 255, 255, 0.3)' : 'none'
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
