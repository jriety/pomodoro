import { useState, useEffect, useCallback } from 'react'
import Timer from './components/Timer'
import Controls from './components/Controls'
import Settings from './components/Settings'
import './App.css'

type Mode = 'work' | 'shortBreak' | 'longBreak'

interface TimeSettings {
  work: number
  shortBreak: number
  longBreak: number
  pomodorosUntilLongBreak: number
}

const DEFAULT_SETTINGS: TimeSettings = {
  work: 25,
  shortBreak: 5,
  longBreak: 15,
  pomodorosUntilLongBreak: 4
}

function App() {
  const [mode, setMode] = useState<Mode>('work')
  const [timeLeft, setTimeLeft] = useState(DEFAULT_SETTINGS.work * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [pomodoros, setPomodoros] = useState(0)
  const [showSettings, setShowSettings] = useState(false)
  const [settings, setSettings] = useState<TimeSettings>(DEFAULT_SETTINGS)

  const modes: { key: Mode; label: string; color: string }[] = [
    { key: 'work', label: '专注', color: '#e74c3c' },
    { key: 'shortBreak', label: '短休息', color: '#2ecc71' },
    { key: 'longBreak', label: '长休息', color: '#3498db' }
  ]

  const currentMode = modes.find(m => m.key === mode)!

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getNextMode = useCallback((): Mode => {
    if (mode === 'work') {
      const newCount = pomodoros + 1
      if (newCount % settings.pomodorosUntilLongBreak === 0) {
        return 'longBreak'
      }
      return 'shortBreak'
    }
    return 'work'
  }, [mode, pomodoros, settings.pomodorosUntilLongBreak])

  const handleComplete = useCallback(() => {
    const api = (window as any).electronAPI
    api?.showNotification(
      mode === 'work' ? '专注结束！' : '休息结束！',
      mode === 'work' ? '该休息一下了' : '继续专注吧'
    )

    if (mode === 'work') {
      setPomodoros(p => p + 1)
    }

    const next = getNextMode()
    setMode(next)
    setTimeLeft(settings[next] * 60)
    setIsRunning(false)
  }, [mode, getNextMode, settings])

  useEffect(() => {
    let interval: number | undefined

    if (isRunning && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft(t => t - 1)
      }, 1000)
    } else if (timeLeft === 0 && isRunning) {
      handleComplete()
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, timeLeft, handleComplete])

  useEffect(() => {
    const api = (window as any).electronAPI
    if (!api?.onTrayToggle) return

    const cleanup = api.onTrayToggle(() => {
      setIsRunning(prev => {
        if (timeLeft > 0) return !prev
        return prev
      })
    })
    return cleanup
  }, [timeLeft])

  const handleStart = () => setIsRunning(true)
  const handlePause = () => setIsRunning(false)
  const handleReset = () => {
    setIsRunning(false)
    setTimeLeft(settings[mode] * 60)
  }

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode)
    setTimeLeft(settings[newMode] * 60)
    setIsRunning(false)
  }

  const handleSettingsSave = (newSettings: TimeSettings) => {
    setSettings(newSettings)
    setTimeLeft(newSettings[mode] * 60)
    setShowSettings(false)
  }

  const progress = 1 - timeLeft / (settings[mode] * 60)

  return (
    <div className="app">
      <header className="header">
        <h1>番茄钟</h1>
        <button className="settings-btn" onClick={() => setShowSettings(true)}>
          ⚙
        </button>
      </header>

      <nav className="mode-tabs">
        {modes.map(m => (
          <button
            key={m.key}
            className={`mode-tab ${mode === m.key ? 'active' : ''}`}
            style={{ '--tab-color': m.color } as React.CSSProperties}
            onClick={() => handleModeChange(m.key)}
          >
            {m.label}
          </button>
        ))}
      </nav>

      <div className="timer-container">
        <div className="timer-ring" style={{ '--progress': progress, '--ring-color': currentMode.color } as React.CSSProperties}>
          <div className="timer-inner">
            <span className="time">{formatTime(timeLeft)}</span>
            <span className="mode-label" style={{ color: currentMode.color }}>{currentMode.label}</span>
          </div>
        </div>
      </div>

      <div className="pomodoro-count">
        <span>番茄计数: </span>
        <span className="count">{pomodoros}</span>
      </div>

      <Controls
        isRunning={isRunning}
        onStart={handleStart}
        onPause={handlePause}
        onReset={handleReset}
        color={currentMode.color}
      />

      {showSettings && (
        <Settings
          settings={settings}
          onSave={handleSettingsSave}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  )
}

export default App
