import { useState } from 'react'
import type { TranslationSegment } from '../types'

interface Props {
  segments: TranslationSegment[]
}

export default function TranslationView({ segments }: Props) {
  const [showBilingual, setShowBilingual] = useState(true)

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-text-secondary">
          共 {segments.length} 段
        </p>
        <button
          onClick={() => setShowBilingual(!showBilingual)}
          className="text-xs px-3 py-1 border border-border rounded-full hover:bg-surface transition-colors"
        >
          {showBilingual ? '双语对照' : '仅译文'}
        </button>
      </div>

      <div className="space-y-4">
        {segments.map((seg, i) => (
          <div
            key={i}
            className="bg-surface rounded-lg border border-border p-4"
          >
            {showBilingual && (
              <p className="text-xs text-text-secondary mb-2 leading-relaxed whitespace-pre-wrap">
                {seg.original.slice(0, 300)}
                {seg.original.length > 300 ? '...' : ''}
              </p>
            )}
            <p className={`reader-content whitespace-pre-wrap text-text ${
              showBilingual ? 'border-t border-border pt-2' : ''
            }`}>
              {seg.translated}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
