interface TimerProps {
  time: string
  mode: string
  color: string
}

function Timer({ time, mode, color }: TimerProps) {
  return (
    <div className="timer">
      <span className="time">{time}</span>
      <span className="mode" style={{ color }}>{mode}</span>
    </div>
  )
}

export default Timer
