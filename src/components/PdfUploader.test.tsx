import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import PdfUploader from './PdfUploader'

function createFile(name: string, type: string): File {
  return new File(['test'], name, { type })
}

describe('PdfUploader', () => {
  it('renders upload prompt when not disabled', () => {
    render(<PdfUploader onFile={vi.fn()} />)
    expect(screen.getByText(/拖拽 PDF 文件到此处/i)).toBeDefined()
  })

  it('renders loading state when disabled', () => {
    render(<PdfUploader onFile={vi.fn()} disabled />)
    expect(screen.getByText(/正在解析 PDF/i)).toBeDefined()
  })

  it('calls onFile with a valid PDF when selected via input', async () => {
    const onFile = vi.fn()
    const user = userEvent.setup()
    render(<PdfUploader onFile={onFile} />)

    const input = screen.getByTestId('pdf-input') as HTMLInputElement
    const file = createFile('paper.pdf', 'application/pdf')
    await user.upload(input, file)

    expect(onFile).toHaveBeenCalledTimes(1)
    expect(onFile).toHaveBeenCalledWith(file)
  })

  it('rejects non-PDF files by type', async () => {
    const onFile = vi.fn()
    const user = userEvent.setup()
    render(<PdfUploader onFile={onFile} />)

    const input = screen.getByTestId('pdf-input') as HTMLInputElement
    const file = createFile('paper.txt', 'text/plain')
    await user.upload(input, file)

    // onFile should NOT be called for non-PDF files
    expect(onFile).not.toHaveBeenCalled()
  })

  it('calls onFile for PDF files identified by .pdf extension', async () => {
    const onFile = vi.fn()
    const user = userEvent.setup()
    render(<PdfUploader onFile={onFile} />)

    // Sometimes browsers report PDF type as '' for unknown file types
    // Our component handles this via .pdf extension check
    const file = createFile('thesis.pdf', '')
    const input = screen.getByTestId('pdf-input') as HTMLInputElement
    await user.upload(input, file)

    expect(onFile).toHaveBeenCalledWith(file)
  })

  it('input is disabled when component is disabled', () => {
    render(<PdfUploader onFile={vi.fn()} disabled />)
    const input = screen.getByTestId('pdf-input') as HTMLInputElement
    expect(input.disabled).toBe(true)
  })
})
