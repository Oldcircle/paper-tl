import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from './Home'

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  )
}

describe('Home', () => {
  it('renders the title and description', () => {
    renderHome()
    expect(screen.getByText('论文翻译')).toBeDefined()
    expect(screen.getByText(/上传 PDF 论文/i)).toBeDefined()
  })

  it('renders the PDF upload area', () => {
    renderHome()
    expect(screen.getByText(/拖拽 PDF 文件到此处/i)).toBeDefined()
  })
})
