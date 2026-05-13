import { useState, useEffect, useCallback } from 'react'

type Theme = 'light' | 'dark'
type FontSize = 'sm' | 'md' | 'lg'

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('paper-tl-theme')
    if (saved === 'dark' || saved === 'light') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('paper-tl-theme', theme)
  }, [theme])

  const toggle = useCallback(() => {
    setThemeState((t) => (t === 'light' ? 'dark' : 'light'))
  }, [])

  return { theme, toggle }
}

export function useFontSize() {
  const [size, setSizeState] = useState<FontSize>(() => {
    const saved = localStorage.getItem('paper-tl-font-size')
    if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved
    return 'md'
  })

  useEffect(() => {
    document.documentElement.dataset.fontSize = size
    localStorage.setItem('paper-tl-font-size', size)
  }, [size])

  const cycle = useCallback(() => {
    setSizeState((s) => {
      if (s === 'sm') return 'md'
      if (s === 'md') return 'lg'
      return 'sm'
    })
  }, [])

  return { size, cycle }
}

export const FONT_SIZE_LABELS: Record<string, string> = {
  sm: '小',
  md: '中',
  lg: '大',
}
