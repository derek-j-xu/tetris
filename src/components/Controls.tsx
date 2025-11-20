import './Controls.css';

export function Controls() {
  return (
    <div className="controls">
      <h3>Controls</h3>
      <div className="controls-list">
        <div className="control-item">
          <kbd>←</kbd> / <kbd>→</kbd> Move
        </div>
        <div className="control-item">
          <kbd>↓</kbd> Soft Drop
        </div>
        <div className="control-item">
          <kbd>↑</kbd> / <kbd>Space</kbd> Rotate
        </div>
        <div className="control-item">
          <kbd>Enter</kbd> Hard Drop
        </div>
        <div className="control-item">
          <kbd>P</kbd> Pause
        </div>
      </div>
    </div>
  );
}
