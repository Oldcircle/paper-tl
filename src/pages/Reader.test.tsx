import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Reader from './Reader'
import type { PdfData } from '../types'

function renderReader(state?: { pdfData?: PdfData }) {
  return render(
    <MemoryRouter initialEntries={[{ pathname: '/reader', state }]}>
      <Reader />
    </MemoryRouter>,
  )
}

const samplePdf: PdfData = {
  title: 'Test Paper',
  pages: [
    { page: 1, text: 'This is the abstract of the paper.' },
    { page: 2, text: 'This is the introduction section.' },
  ],
  totalPages: 2,
}

describe('Reader', () => {
  it('shows empty state when no PDF data provided', () => {
    renderReader()
    expect(screen.getByText(/请先从首页上传 PDF/i)).toBeDefined()
  })

  it('displays PDF title and page count', () => {
    renderReader({ pdfData: samplePdf })
    expect(screen.getByText('Test Paper')).toBeDefined()
    expect(screen.getByText(/共 2 页/i)).toBeDefined()
  })

  it('renders each page with text content', () => {
    renderReader({ pdfData: samplePdf })
    expect(screen.getByText(/第 1 页/)).toBeDefined()
    expect(screen.getByText(/第 2 页/)).toBeDefined()
    expect(screen.getByText('This is the abstract of the paper.')).toBeDefined()
    expect(screen.getByText('This is the introduction section.')).toBeDefined()
  })

  it('shows placeholder for empty pages', () => {
    renderReader({
      pdfData: { title: 'Empty', pages: [{ page: 1, text: '' }], totalPages: 1 },
    })
    expect(screen.getByText(/本页无可提取文本/)).toBeDefined()
  })
})
