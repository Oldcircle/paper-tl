import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SettingsPanel from './SettingsPanel'

const storage = new Map<string, string>()
Object.defineProperty(globalThis, 'localStorage', {
  value: {
    getItem: vi.fn((key: string) => storage.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => storage.set(key, value)),
    removeItem: vi.fn((key: string) => storage.delete(key)),
  },
})

describe('SettingsPanel', () => {
  beforeEach(() => {
    storage.clear()
  })

  it('renders all form fields', () => {
    render(<SettingsPanel onSave={vi.fn()} />)
    expect(screen.getByPlaceholderText('sk-...')).toBeDefined()
    expect(screen.getByPlaceholderText('https://api.deepseek.com')).toBeDefined()
    expect(screen.getByPlaceholderText('deepseek-chat')).toBeDefined()
    expect(screen.getByText('DeepSeek')).toBeDefined()
    expect(screen.getByText('OpenAI')).toBeDefined()
  })

  it('calls onSave with config when saved', async () => {
    const onSave = vi.fn()
    const user = userEvent.setup()
    render(<SettingsPanel onSave={onSave} />)

    await user.type(screen.getByPlaceholderText('sk-...'), 'sk-mykey')
    await user.click(screen.getByText('保存配置'))

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({ apiKey: 'sk-mykey' }),
    )
  })

  it('selects preset fills baseUrl and model', async () => {
    const user = userEvent.setup()
    render(<SettingsPanel onSave={vi.fn()} />)

    await user.click(screen.getByText('OpenAI'))

    const baseUrlInput = screen.getByPlaceholderText('https://api.deepseek.com') as HTMLInputElement
    expect(baseUrlInput.value).toBe('https://api.openai.com/v1')

    const modelInput = screen.getByPlaceholderText('deepseek-chat') as HTMLInputElement
    expect(modelInput.value).toBe('gpt-4o')
  })

  it('shows cancel button when onCancel provided', () => {
    render(<SettingsPanel onSave={vi.fn()} onCancel={vi.fn()} />)
    expect(screen.getByText('取消')).toBeDefined()
  })

  it('does not show cancel button when onCancel not provided', () => {
    render(<SettingsPanel onSave={vi.fn()} />)
    expect(screen.queryByText('取消')).toBeNull()
  })
})
