import { useState, useRef, useCallback, type DragEvent, type ChangeEvent } from 'react'

interface Props {
  onFile: (file: File) => void
  disabled?: boolean
}

export default function PdfUploader({ onFile, disabled }: Props) {
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback(
    (file: File) => {
      if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        return
      }
      onFile(file)
      // Reset input so re-uploading the same file works
      if (inputRef.current) {
        inputRef.current.value = ''
      }
    },
    [onFile],
  )

  const onDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault()
      setDragOver(false)
      if (disabled) return
      const file = e.dataTransfer.files?.[0]
      if (file) handleFile(file)
    },
    [disabled, handleFile],
  )

  const onChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) handleFile(file)
    },
    [handleFile],
  )

  return (
    <label
      onDragOver={(e) => {
        e.preventDefault()
        if (!disabled) setDragOver(true)
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={onDrop}
      className={`block border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
        dragOver
          ? 'border-primary bg-blue-50'
          : disabled
            ? 'border-gray-200 opacity-50 cursor-not-allowed'
            : 'border-gray-300 hover:border-primary'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={onChange}
        disabled={disabled}
        className="hidden"
        data-testid="pdf-input"
      />
      {disabled ? (
        <div data-testid="parsing-indicator">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-3" />
          <p className="text-text-secondary text-sm">正在解析 PDF...</p>
        </div>
      ) : (
        <>
          <div className="text-4xl mb-3">📄</div>
          <p className="text-text-secondary text-sm">
            拖拽 PDF 文件到此处，或点击选择
          </p>
        </>
      )}
    </label>
  )
}
