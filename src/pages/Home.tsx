export default function Home() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-[430px]">
        <h1 className="text-2xl font-bold text-center mb-2">论文翻译</h1>
        <p className="text-text-secondary text-center mb-8 text-sm">
          上传 PDF 论文，智能翻译为中文
        </p>

        <label className="block border-2 border-dashed border-border rounded-xl p-12 text-center cursor-pointer hover:border-primary transition-colors mb-8">
          <input type="file" accept=".pdf" className="hidden" />
          <div className="text-4xl mb-3">📄</div>
          <p className="text-text-secondary text-sm">
            点击选择 PDF 文件
          </p>
        </label>

        <button
          disabled
          className="w-full py-3 bg-primary text-white rounded-xl font-medium opacity-50 cursor-not-allowed"
        >
          开始翻译
        </button>
      </div>
    </div>
  )
}
