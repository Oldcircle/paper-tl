import { describe, it, expect, beforeEach, vi } from 'vitest'
import { loadConfig, saveConfig, clearConfig } from './settings'

const storage = new Map<string, string>()
const mockLocalStorage = {
  getItem: vi.fn((key: string) => storage.get(key) ?? null),
  setItem: vi.fn((key: string, value: string) => storage.set(key, value)),
  removeItem: vi.fn((key: string) => storage.delete(key)),
}

Object.defineProperty(globalThis, 'localStorage', { value: mockLocalStorage })

describe('settings', () => {
  beforeEach(() => {
    storage.clear()
    vi.clearAllMocks()
  })

  it('returns defaults when nothing is stored', () => {
    const config = loadConfig()
    expect(config.baseUrl).toBe('https://api.deepseek.com')
    expect(config.model).toBe('deepseek-chat')
    expect(config.apiKey).toBe('')
  })

  it('loads saved config', () => {
    saveConfig({ apiKey: 'sk-test', baseUrl: 'https://custom.api', model: 'gpt-4' })
    const config = loadConfig()
    expect(config.apiKey).toBe('sk-test')
    expect(config.baseUrl).toBe('https://custom.api')
    expect(config.model).toBe('gpt-4')
  })

  it('merges partial saves with defaults', () => {
    saveConfig({ apiKey: 'sk-only', baseUrl: '', model: '' })
    const config = loadConfig()
    expect(config.apiKey).toBe('sk-only')
    expect(config.baseUrl).toBe('https://api.deepseek.com')
    expect(config.model).toBe('deepseek-chat')
  })

  it('clears stored config', () => {
    saveConfig({ apiKey: 'sk-test', baseUrl: 'https://custom.api', model: 'gpt-4' })
    clearConfig()
    const config = loadConfig()
    expect(config.apiKey).toBe('')
  })
})
