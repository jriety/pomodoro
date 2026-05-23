import { useState } from 'react'
import './Settings.css'

interface Settings {
  work: number
  shortBreak: number
  longBreak: number
  pomodorosUntilLongBreak: number
}

interface SettingsProps {
  settings: Settings
  onSave: (settings: Settings) => void
  onClose: () => void
}

function Settings({ settings, onSave, onClose }: SettingsProps) {
  const [form, setForm] = useState(settings)

  const handleChange = (key: keyof Settings, value: number) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(form)
  }

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={e => e.stopPropagation()}>
        <h2>设置</h2>
        <form onSubmit={handleSubmit}>
          <div className="setting-row">
            <label>专注时间（分钟）</label>
            <input
              type="number"
              min="1"
              max="60"
              value={form.work}
              onChange={e => handleChange('work', Number(e.target.value))}
            />
          </div>
          <div className="setting-row">
            <label>短休息（分钟）</label>
            <input
              type="number"
              min="1"
              max="30"
              value={form.shortBreak}
              onChange={e => handleChange('shortBreak', Number(e.target.value))}
            />
          </div>
          <div className="setting-row">
            <label>长休息（分钟）</label>
            <input
              type="number"
              min="1"
              max="60"
              value={form.longBreak}
              onChange={e => handleChange('longBreak', Number(e.target.value))}
            />
          </div>
          <div className="setting-row">
            <label>长休息间隔（个番茄）</label>
            <input
              type="number"
              min="2"
              max="10"
              value={form.pomodorosUntilLongBreak}
              onChange={e => handleChange('pomodorosUntilLongBreak', Number(e.target.value))}
            />
          </div>
          <div className="settings-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="save-btn">
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Settings
