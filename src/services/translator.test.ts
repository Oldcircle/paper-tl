import { describe, it, expect, vi, beforeEach } from 'vitest'
import { translateSegment, translateInBatches } from './translator'
import type { ApiConfig } from './settings'

const mockConfig: ApiConfig = {
  apiKey: 'sk-test',
  baseUrl: 'https://api.test.com',
  model: 'test-model',
}

function mockFetch(body: unknown, status = 200) {
  vi.mocked(fetch).mockResolvedValue(
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    }),
  )
}

describe('translateSegment', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.stubGlobal('fetch', vi.fn())
  })

  it('sends correct request and returns translation', async () => {
    mockFetch({ choices: [{ message: { content: '译文结果' } }] })

    const result = await translateSegment('Hello world', mockConfig)

    expect(fetch).toHaveBeenCalledWith(
      'https://api.test.com/chat/completions',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          Authorization: 'Bearer sk-test',
        }),
      }),
    )
    expect(result).toBe('译文结果')
  })

  it('throws on non-ok response', async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response('Unauthorized', { status: 401 }),
    )

    await expect(translateSegment('text', mockConfig)).rejects.toThrow('翻译请求失败')
  })

  it('returns fallback for empty choices', async () => {
    mockFetch({ choices: [] })

    const result = await translateSegment('text', mockConfig)
    expect(result).toBe('(未返回译文)')
  })
})

describe('translateInBatches', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.stubGlobal('fetch', vi.fn())
  })

  it('translates all items and reports progress', async () => {
    mockFetch({ choices: [{ message: { content: '翻译' } }] })

    const onProgress = vi.fn()
    const results = await translateInBatches(['a', 'b', 'c'], mockConfig, onProgress)

    expect(results).toHaveLength(3)
    expect(onProgress).toHaveBeenCalledTimes(3)
    expect(onProgress).toHaveBeenLastCalledWith(3, 3)
  })

  it('retries once on failure', async () => {
    vi.mocked(fetch)
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce(new Response(
        JSON.stringify({ choices: [{ message: { content: '重试成功' } }] }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ))

    const results = await translateInBatches(['text'], mockConfig)
    expect(results[0]).toBe('重试成功')
    expect(fetch).toHaveBeenCalledTimes(2)
  })

  it('returns fallback text after retry also fails', async () => {
    vi.mocked(fetch).mockRejectedValue(new Error('Network error'))

    const results = await translateInBatches(['some long text here'], mockConfig)
    expect(results[0]).toContain('[翻译失败]')
    expect(results[0]).toContain('some long text here')
    expect(fetch).toHaveBeenCalledTimes(2)
  })

  it('stops when aborted', async () => {
    mockFetch({ choices: [{ message: { content: 'ok' } }] })

    const controller = new AbortController()
    controller.abort()

    const results = await translateInBatches(['a', 'b', 'c'], mockConfig, undefined, controller.signal)
    expect(results).toHaveLength(0)
  })
})
