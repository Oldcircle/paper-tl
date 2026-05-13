# Paper Translator — 状态快照

> 上次更新: 2026-05-13

## 当前进度

**Phase 1：项目脚手架** — 已完成

**Phase 2：PDF 解析** — 已完成

**Phase 3：翻译引擎** — 已完成

- [x] 翻译 API 封装（OpenAI 兼容接口，含系统提示词）
- [x] 分段翻译策略（按段落 + 自动重试 + AbortController）
- [x] API 配置面板（Key / Base URL / 模型 + DeepSeek/OpenAI/OpenRouter 预设）
- [x] Settings 持久化（localStorage，只有 API Key 会覆盖默认值）
- [x] 翻译进度显示（进度条 + 已完成/总数）
- [x] TranslationView 组件（双语对照 / 仅译文切换）
- [x] Reader 页面完整流程（配置 → 翻译 → 结果展示）

**Phase 4：阅读体验** — 待开始

- [ ] 字体大小调节
- [ ] 日间/夜间模式
- [ ] 阅读进度保存
- [ ] 复制/导出译文

## 阻塞项

无

## 测试覆盖 (38 tests / 8 files)

```
src/services/pdfParser.test.ts        5 tests (合并段落逻辑)
src/services/settings.test.ts         4 tests (配置存取、合并、清空)
src/services/translator.test.ts       7 tests (API 调用、重试、abort、fallback)
src/components/PdfUploader.test.tsx    5 tests (上传组件交互)
src/components/SettingsPanel.test.tsx  5 tests (表单、预设选择、保存)
src/components/TranslationView.test.tsx 5 tests (渲染、双语切换、截断)
src/pages/Home.test.tsx               2 tests (首页渲染)
src/pages/Reader.test.tsx             4 tests (空态、标题、分页、空页)
```

> 运行: `pnpm vitest run`

## 下次继续

1. 添加字体大小调节功能
2. 实现日间/夜间模式切换
3. 阅读进度保存
4. 复制/导出译文功能

## 设计决策

- **纯前端方案**：PDF 解析和 API 调用全在浏览器端完成，无需后端服务器
- **API Key 本地存储**：用户自己的 API Key 存在 localStorage，不上传任何服务器
- **移动端优先**：以 430px 为设计基准宽度，同时适配更大屏幕
- **翻译引擎**：使用 OpenAI 兼容 API（优先推荐 DeepSeek，中文翻译质量好且成本低）
- **系统提示词**：内置学术翻译专用 system prompt，保证翻译质量
