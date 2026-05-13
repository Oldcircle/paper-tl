import { useState, useCallback, useRef } from 'react'
import type { TranslationSegment } from '../types'
import type { ApiConfig } from '../services/settings'
import { translateInBatches } from '../services/translator'
import { mergePagesIntoParagraphs } from '../services/pdfParser'

export function useTranslation(config: ApiConfig | null) {
  const [segments, setSegments] = useState<TranslationSegment[]>([])
  const [progress, setProgress] = useState({ done: 0, total: 0 })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const startTranslation = useCallback(
    async (pageTexts: { page: number; text: string }[]) => {
      if (!config) {
        setError('请先配置 API')
        return
      }

      setError(null)
      setLoading(true)
      setProgress({ done: 0, total: 0 })

      const controller = new AbortController()
      abortRef.current = controller

      try {
        const paragraphs = mergePagesIntoParagraphs(
          pageTexts.map((p) => ({ page: p.page, text: p.text })),
        )

        setProgress({ done: 0, total: paragraphs.length })

        const translations = await translateInBatches(
          paragraphs,
          config,
          (done, total) => setProgress({ done, total }),
          controller.signal,
        )

        const result: TranslationSegment[] = paragraphs.map((original, i) => ({
          page: 0,
          paragraphIndex: i,
          original,
          translated: translations[i] ?? '[翻译失败]',
        }))

        setSegments(result)
      } catch (e) {
        if (e instanceof Error && e.name !== 'AbortError') {
          setError(e.message)
        }
      } finally {
        setLoading(false)
        abortRef.current = null
      }
    },
    [config],
  )

  const abort = useCallback(() => {
    abortRef.current?.abort()
  }, [])

  const reset = useCallback(() => {
    setSegments([])
    setProgress({ done: 0, total: 0 })
    setError(null)
    setLoading(false)
  }, [])

  return { segments, progress, loading, error, startTranslation, abort, reset }
}
