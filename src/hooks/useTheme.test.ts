
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTheme, useFontSize } from './useTheme'

const storage = new Map<string, string>()
Object.defineProperty(globalThis, 'localStorage', {
  value: {
    getItem: vi.fn((key: string) => storage.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => storage.set(key, value)),
  },
})

describe('useTheme', () => {
  beforeEach(() => {
    storage.clear()
  })

  it('defaults to light', () => {
    const { result } = renderHook(() => useTheme())
    expect(result.current.theme).toBe('light')
  })

  it('toggles between light and dark', () => {
    const { result } = renderHook(() => useTheme())
    act(() => result.current.toggle())
    expect(result.current.theme).toBe('dark')
    act(() => result.current.toggle())
    expect(result.current.theme).toBe('light')
  })

  it('sets data-theme on documentElement', () => {
    const { result } = renderHook(() => useTheme())
    expect(document.documentElement.dataset.theme).toBe('light')
    act(() => result.current.toggle())
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})

describe('useFontSize', () => {
  beforeEach(() => {
    storage.clear()
  })

  it('defaults to md', () => {
    const { result } = renderHook(() => useFontSize())
    expect(result.current.size).toBe('md')
  })

  it('cycles sm → md → lg → sm', () => {
    const { result } = renderHook(() => useFontSize())
    act(() => result.current.cycle())
    expect(result.current.size).toBe('lg')
    act(() => result.current.cycle())
    expect(result.current.size).toBe('sm')
    act(() => result.current.cycle())
    expect(result.current.size).toBe('md')
  })

  it('sets data-font-size on documentElement', () => {
    const { result } = renderHook(() => useFontSize())
    expect(document.documentElement.dataset.fontSize).toBe('md')
    act(() => result.current.cycle())
    expect(document.documentElement.dataset.fontSize).toBe('lg')
  })
})
