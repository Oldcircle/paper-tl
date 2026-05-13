import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PdfUploader from '../components/PdfUploader'
import { extractPdfText } from '../services/pdfParser'
import type { PdfData } from '../types'

export default function Home() {
  const [parsing, setParsing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleFile = async (file: File) => {
    setError(null)
    setParsing(true)
    try {
      const data: PdfData = await extractPdfText(file)
      navigate('/reader', { state: { pdfData: data } })
    } catch (e) {
      setError(e instanceof Error ? e.message : '解析 PDF 失败，请重试')
    } finally {
      setParsing(false)
    }
  }

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-[430px]">
        <h1 className="text-2xl font-bold text-center mb-2">论文翻译</h1>
        <p className="text-text-secondary text-center mb-8 text-sm">
          上传 PDF 论文，智能翻译为中文
        </p>

        <div className="mb-4">
          <PdfUploader onFile={handleFile} disabled={parsing} />
        </div>

        {error && (
          <p className="text-sm text-red-500 text-center mb-4">{error}</p>
        )}
      </div>
    </div>
  )
}
