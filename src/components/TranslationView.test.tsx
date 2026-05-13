import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TranslationView from './TranslationView'
import type { TranslationSegment } from '../types'

const segments: TranslationSegment[] = [
  {
    page: 0,
    paragraphIndex: 0,
    original: 'The results show significant improvement.',
    translated: '结果显示显着改善。',
  },
  {
    page: 0,
    paragraphIndex: 1,
    original: 'Future work will explore additional methods.',
    translated: '未来的工作将探索更多方法。',
  },
]

describe('TranslationView', () => {
  it('renders translated text', () => {
    render(<TranslationView segments={segments} />)
    expect(screen.getByText('结果显示显着改善。')).toBeDefined()
    expect(screen.getByText('未来的工作将探索更多方法。')).toBeDefined()
  })

  it('shows bilingual view by default', () => {
    render(<TranslationView segments={segments} />)
    expect(screen.getByText('双语对照')).toBeDefined()
    expect(screen.getByText('The results show significant improvement.')).toBeDefined()
  })

  it('toggles to translation-only view', async () => {
    const user = userEvent.setup()
    render(<TranslationView segments={segments} />)

    await user.click(screen.getByText('双语对照'))

    // Original text should be hidden in translation-only mode
    expect(screen.queryByText('The results show significant improvement.')).toBeNull()
    expect(screen.getByText('仅译文')).toBeDefined()
  })

  it('shows segment count', () => {
    render(<TranslationView segments={segments} />)
    expect(screen.getByText('共 2 段')).toBeDefined()
  })

  it('truncates long original texts', () => {
    const longText = 'a'.repeat(400)
    render(
      <TranslationView
        segments={[{ page: 0, paragraphIndex: 0, original: longText, translated: '译' }]}
      />,
    )
    expect(screen.getByText(new RegExp(`^${'a'.repeat(300)}`))).toBeDefined()
    expect(screen.getByText(/\.\.\.$/)).toBeDefined()
  })
})
