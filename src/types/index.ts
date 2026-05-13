export interface PageContent {
  page: number
  text: string
}

export interface PdfData {
  title: string
  pages: PageContent[]
  totalPages: number
}

export interface TranslationSegment {
  page: number
  paragraphIndex: number
  original: string
  translated: string
}

export type TranslationStatus = 'idle' | 'parsing' | 'translating' | 'done' | 'error'
