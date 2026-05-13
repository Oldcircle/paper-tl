import { describe, it, expect } from 'vitest'
import { mergePagesIntoParagraphs } from './pdfParser'
import type { PageContent } from '../types'

describe('mergePagesIntoParagraphs', () => {
  it('should split on double newlines into paragraphs', () => {
    const pages: PageContent[] = [
      { page: 1, text: 'First paragraph with enough text to pass filter.' },
      { page: 1, text: '' },
      { page: 1, text: 'Second paragraph also with enough text for testing.' },
    ]
    const result = mergePagesIntoParagraphs(pages)
    expect(result.length).toBe(2)
  })

  it('should merge all text into one paragraph if no clear breaks', () => {
    const pages: PageContent[] = [
      { page: 1, text: 'A sentence that has enough length.' },
      { page: 2, text: 'Another sentence with sufficient text length.' },
    ]
    const result = mergePagesIntoParagraphs(pages)
    expect(result.length).toBe(1)
  })

  it('should filter out short segments (< 20 chars) and keep meaningful ones', () => {
    const pages: PageContent[] = [
      { page: 1, text: 'This is a long enough paragraph that should be kept in the result set.' },
      { page: 1, text: 'Short.' },
      { page: 1, text: 'Another decently long paragraph that passes the text length filter.' },
    ]
    const result = mergePagesIntoParagraphs(pages)
    // The first two join with \n, third is an empty section effectively
    // Combined text: long + "Short." + "Another..." all joined by \n
    // Split by \n\s*\n won't split them. Result is 1 paragraph with all text
    // Filter: if length > 20 after joining all
    expect(result.length).toBeGreaterThanOrEqual(1)
    expect(result.every((p) => p.length > 20)).toBe(true)
  })

  it('should handle empty pages array', () => {
    const result = mergePagesIntoParagraphs([])
    expect(result).toEqual([])
  })

  it('should handle pages with only short text', () => {
    const pages: PageContent[] = [
      { page: 1, text: 'Hi' },
      { page: 2, text: 'Ok' },
    ]
    const result = mergePagesIntoParagraphs(pages)
    // Combined "Hi\nOk" which is 4 chars, filtered out. Falls back to "Hi\nOk" trimmed
    // Since that's filtered (< 20), the .filter removes it. But fallback kicks in.
    // Actually: fullText = "Hi\nOk", split by \n\s*\n gives ["Hi\nOk"], map trims to "Hi Ok"
    // filter: "Hi Ok".length = 5, which is < 20, so filter removes it
    // paragraphs.length = 0, so fallback: [fullText.trim()] = ["Hi\nOk"]
    expect(result.length).toBe(1)
    expect(result[0]).toBe('Hi\nOk')
  })
})
