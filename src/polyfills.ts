// Safari < 17.4 doesn't expose ReadableStream[Symbol.asyncIterator].
// pdfjs-dist 5.x relies on `for await (const v of readableStream)`, so without
// this shim PDF parsing throws "undefined is not a function (near '...value of readableStream...')".
const proto = (globalThis as { ReadableStream?: { prototype: unknown } }).ReadableStream?.prototype as
  | Record<PropertyKey, unknown>
  | undefined

if (proto && !(Symbol.asyncIterator in proto)) {
  proto[Symbol.asyncIterator] = function (this: ReadableStream) {
    const reader = this.getReader()
    return {
      next: () => reader.read() as Promise<IteratorResult<unknown>>,
      return: (value?: unknown) => {
        reader.releaseLock()
        return Promise.resolve({ value, done: true } as IteratorResult<unknown>)
      },
      [Symbol.asyncIterator]() {
        return this
      },
    }
  }
}
