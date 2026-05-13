import type { ApiConfig } from './settings'

const SYSTEM_PROMPT = `你是一个专业的学术论文翻译助手。请将以下英文论文段落翻译成中文。

翻译要求：
- 保持学术严谨性，准确翻译专业术语
- 保持原文的段落结构和语序，不要合并或拆分段落的句子
- 译文流畅自然，符合中文学术写作习惯
- 对于数学公式、代码、引用编号等，保持原样不翻译
- 只输出译文，不要添加任何解释或注释`

export async function translateSegment(
  text: string,
  config: ApiConfig,
): Promise<string> {
  const response = await fetch(`${config.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: text },
      ],
      temperature: 0.1,
      max_tokens: 4096,
    }),
  })

  if (!response.ok) {
    const body = await response.text().catch(() => '')
    throw new Error(`翻译请求失败 (${response.status}): ${body.slice(0, 200)}`)
  }

  const data = await response.json()
  return data.choices?.[0]?.message?.content ?? '(未返回译文)'
}

export async function translateInBatches(
  texts: string[],
  config: ApiConfig,
  onProgress?: (done: number, total: number) => void,
  signal?: AbortSignal,
): Promise<string[]> {
  const results: string[] = []
  const total = texts.length

  for (let i = 0; i < total; i++) {
    if (signal?.aborted) break
    try {
      const translated = await translateSegment(texts[i], config)
      results.push(translated)
    } catch (e) {
      // Retry once
      if (signal?.aborted) break
      try {
        const translated = await translateSegment(texts[i], config)
        results.push(translated)
      } catch {
        results.push(`[翻译失败] ${texts[i].slice(0, 100)}...`)
      }
    }
    onProgress?.(i + 1, total)
  }

  return results
}
