import './Controls.css'

interface ControlsProps {
  isRunning: boolean
  onStart: () => void
  onPause: () => void
  onReset: () => void
  color: string
}

function Controls({ isRunning, onStart, onPause, onReset, color }: ControlsProps) {
  return (
    <div className="controls">
      {isRunning ? (
        <button className="control-btn pause" onClick={onPause}>
          暂停
        </button>
      ) : (
        <button className="control-btn start" style={{ background: color }} onClick={onStart}>
          开始
        </button>
      )}
      <button className="control-btn reset" onClick={onReset}>
        重置
      </button>
    </div>
  )
}

export default Controls
