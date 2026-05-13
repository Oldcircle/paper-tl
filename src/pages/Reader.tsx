import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { PdfData } from '../types'
import type { ApiConfig } from '../services/settings'
import { loadConfig } from '../services/settings'
import SettingsPanel from '../components/SettingsPanel'
import TranslationView from '../components/TranslationView'
import { useTranslation } from '../hooks/useTranslation'
import { useTheme, useFontSize, FONT_SIZE_LABELS } from '../hooks/useTheme'

export default function Reader() {
  const location = useLocation()
  const navigate = useNavigate()
  const pdfData = (location.state as { pdfData?: PdfData })?.pdfData

  const [config, setConfig] = useState<ApiConfig>(loadConfig)
  const [showSettings, setShowSettings] = useState(!config.apiKey)
  const { segments, progress, loading, error, startTranslation, abort, reset } =
    useTranslation(config)
  const { theme, toggle: toggleTheme } = useTheme()
  const { size, cycle: cycleFontSize } = useFontSize()

  if (!pdfData) {
    return (
      <div className="min-h-dvh flex flex-col items-center p-6">
        <div className="w-full max-w-[430px]">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => navigate('/')}
              className="p-2 -ml-2 rounded-lg hover:bg-gray-100"
            >
              ← 返回
            </button>
            <h1 className="text-lg font-semibold">译文阅读</h1>
          </div>
          <div className="text-text-secondary text-center py-20 text-sm reader-content">
            请先从首页上传 PDF
          </div>
        </div>
      </div>
    )
  }

  const hasStarted = segments.length > 0 || loading

  return (
    <div className="min-h-dvh flex flex-col items-center p-6">
      <div className="w-full max-w-[430px]">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <button
            onClick={() => navigate('/')}
            className="p-2 -ml-2 rounded-lg hover:bg-gray-100 shrink-0"
          >
            ← 返回
          </button>
          <h1 className="text-lg font-semibold truncate flex-1">{pdfData.title}</h1>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="shrink-0 p-2 rounded-lg hover:bg-gray-100"
          >
            ⚙
          </button>
        </div>

        {/* Reading toolbar */}
        <div className="flex items-center justify-between mb-4 text-xs">
          <span className="text-text-secondary">
            共 {pdfData.totalPages} 页
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={cycleFontSize}
              className="px-2 py-1 border border-border rounded-md hover:bg-surface"
              title="字体大小"
            >
              Aa {FONT_SIZE_LABELS[size]}
            </button>
            <button
              onClick={toggleTheme}
              className="px-2 py-1 border border-border rounded-md hover:bg-surface"
              title={theme === 'light' ? '切换夜间模式' : '切换日间模式'}
            >
              {theme === 'light' ? '🌙' : '☀'}
            </button>
          </div>
        </div>

        {showSettings && (
          <div className="mb-4">
            <SettingsPanel
              onSave={(cfg) => {
                setConfig(cfg)
                setShowSettings(false)
              }}
              onCancel={() => setShowSettings(false)}
            />
          </div>
        )}

        {/* Pre-translation: show original text + translate button */}
        {!hasStarted && (
          <>
            <p className="text-xs text-text-secondary mb-4">已提取文本</p>

            <div className="space-y-4 mb-6">
              {pdfData.pages.slice(0, 3).map((page) => (
                <div
                  key={page.page}
                  className="bg-surface rounded-lg border border-border p-4"
                >
                  <p className="text-xs text-text-secondary mb-2">
                    第 {page.page} 页 {page.page === 3 && pdfData.totalPages > 3 ? '(预览)' : ''}
                  </p>
                  <p className="reader-content whitespace-pre-wrap text-text">
                    {page.text.slice(0, 300)}
                    {page.text.length > 300 ? '...' : ''}
                    {!page.text && '(本页无可提取文本)'}
                  </p>
                </div>
              ))}
              {pdfData.totalPages > 3 && (
                <p className="text-xs text-text-secondary text-center">
                  还有 {pdfData.totalPages - 3} 页...
                </p>
              )}
            </div>

            <button
              onClick={() => {
                if (!config.apiKey) {
                  setShowSettings(true)
                  return
                }
                startTranslation(pdfData.pages)
              }}
              className="w-full py-3 bg-primary text-white rounded-xl font-medium"
            >
              {config.apiKey ? '开始翻译' : '请先配置 API'}
            </button>
          </>
        )}

        {/* Translating: show progress */}
        {loading && (
          <div className="py-12 text-center">
            <div className="animate-spin w-10 h-10 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-sm text-text-secondary">
              正在翻译... {progress.done}/{progress.total}
            </p>
            <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{
                  width: `${progress.total > 0 ? (progress.done / progress.total) * 100 : 0}%`,
                }}
              />
            </div>
            <button
              onClick={abort}
              className="mt-3 text-xs text-text-secondary underline"
            >
              取消
            </button>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-red-600">{error}</p>
            <button
              onClick={reset}
              className="mt-2 text-xs text-red-600 underline"
            >
              重试
            </button>
          </div>
        )}

        {/* Done: translation results */}
        {segments.length > 0 && !loading && (
          <TranslationView segments={segments} />
        )}
      </div>
    </div>
  )
}
