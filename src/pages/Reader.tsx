export default function Reader() {
  return (
    <div className="min-h-dvh flex flex-col items-center p-6">
      <div className="w-full max-w-[430px]">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => history.back()}
            className="p-2 -ml-2 rounded-lg hover:bg-gray-100"
          >
            ← 返回
          </button>
          <h1 className="text-lg font-semibold">译文阅读</h1>
        </div>

        <div className="text-text-secondary text-center py-20 text-sm">
          请先从首页上传 PDF
        </div>
      </div>
    </div>
  )
}
