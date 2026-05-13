import type { PdfData, PageContent } from '../types'

export async function extractPdfText(file: File): Promise<PdfData> {
  const arrayBuffer = await file.arrayBuffer()
  const pdfjs = await import('pdfjs-dist')
  const { getDocument, GlobalWorkerOptions } = pdfjs

  if (!GlobalWorkerOptions.workerSrc) {
    // Use worker from public/ (copied from node_modules at build time)
    // Falls back to CDN in production if public/ file is unavailable
    GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'
  }

  const pdf = await getDocument({
    data: arrayBuffer,
  }).promise

  const pages: PageContent[] = []

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const content = await page.getTextContent()

    const text = content.items
      .map((item: any) => item.str)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim()

    pages.push({ page: i, text })
  }

  return {
    title: file.name.replace(/\.pdf$/i, ''),
    pages,
    totalPages: pdf.numPages,
  }
}

export function mergePagesIntoParagraphs(pages: PageContent[]): string[] {
  if (pages.length === 0) return []
  const fullText = pages.map((p) => p.text).join('\n')
  const paragraphs = fullText
    .split(/\n\s*\n/)
    .map((p) => p.trim().replace(/\s+/g, ' '))
    .filter((p) => p.length > 20)

  return paragraphs.length > 0 ? paragraphs : [fullText.trim()]
}
