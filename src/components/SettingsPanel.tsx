import { useState, useEffect } from 'react'
import type { ApiConfig } from '../services/settings'
import { loadConfig, saveConfig, PRESETS } from '../services/settings'

interface Props {
  onSave: (config: ApiConfig) => void
  onCancel?: () => void
}

export default function SettingsPanel({ onSave, onCancel }: Props) {
  const [config, setConfig] = useState<ApiConfig>(loadConfig)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setConfig(loadConfig())
  }, [])

  const handlePreset = (label: string) => {
    const preset = PRESETS.find((p) => p.label === label)
    if (preset) {
      const updated = { ...config, baseUrl: preset.baseUrl, model: preset.model }
      setConfig(updated)
    }
  }

  const handleSave = () => {
    saveConfig(config)
    onSave(config)
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="bg-white border border-border rounded-xl p-5 space-y-4">
      <h2 className="font-semibold">API 配置</h2>

      <div>
        <label className="block text-xs text-text-secondary mb-1">API Key</label>
        <input
          type="password"
          value={config.apiKey}
          onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
          placeholder="sk-..."
          className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
        />
      </div>

      <div>
        <label className="block text-xs text-text-secondary mb-1">预设</label>
        <div className="flex gap-2 flex-wrap">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => handlePreset(p.label)}
              className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                config.baseUrl === p.baseUrl
                  ? 'bg-primary text-white border-primary'
                  : 'border-border hover:border-primary'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs text-text-secondary mb-1">Base URL</label>
        <input
          type="text"
          value={config.baseUrl}
          onChange={(e) => setConfig({ ...config, baseUrl: e.target.value })}
          placeholder="https://api.deepseek.com"
          className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
        />
      </div>

      <div>
        <label className="block text-xs text-text-secondary mb-1">模型</label>
        <input
          type="text"
          value={config.model}
          onChange={(e) => setConfig({ ...config, model: e.target.value })}
          placeholder="deepseek-chat"
          className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleSave}
          className="flex-1 py-2 bg-primary text-white rounded-lg text-sm font-medium"
        >
          {saved ? '已保存' : '保存配置'}
        </button>
        {onCancel && (
          <button
            onClick={onCancel}
            className="px-4 py-2 border border-border rounded-lg text-sm"
          >
            取消
          </button>
        )}
      </div>
    </div>
  )
}
