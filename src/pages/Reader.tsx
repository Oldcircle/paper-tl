import { useLocation, useNavigate } from 'react-router-dom'
import type { PdfData } from '../types'

export default function Reader() {
  const location = useLocation()
  const navigate = useNavigate()
  const pdfData = (location.state as { pdfData?: PdfData })?.pdfData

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
          <div className="text-text-secondary text-center py-20 text-sm">
            请先从首页上传 PDF
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-dvh flex flex-col items-center p-6">
      <div className="w-full max-w-[430px]">
        <div className="flex items-center gap-3 mb-2">
          <button
            onClick={() => navigate('/')}
            className="p-2 -ml-2 rounded-lg hover:bg-gray-100 shrink-0"
          >
            ← 返回
          </button>
          <h1 className="text-lg font-semibold truncate">{pdfData.title}</h1>
        </div>
        <p className="text-xs text-text-secondary mb-6">
          共 {pdfData.totalPages} 页 · 已提取文本
        </p>

        <div className="space-y-4">
          {pdfData.pages.map((page) => (
            <div
              key={page.page}
              className="bg-white rounded-lg border border-border p-4"
            >
              <p className="text-xs text-text-secondary mb-2">
                第 {page.page} 页
              </p>
              <p className="text-sm leading-relaxed whitespace-pre-wrap text-text">
                {page.text || '(本页无可提取文本)'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
