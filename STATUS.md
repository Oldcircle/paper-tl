# Paper Translator — 状态快照

> 上次更新: 2026-05-13

## 当前进度

**Phase 1：项目脚手架** — ✅ 已完成

**Phase 2：PDF 解析** — ✅ 已完成

**Phase 3：翻译引擎** — ✅ 已完成

**Phase 4：阅读体验** — ✅ 已完成（MVP 最小集）

- [x] 字体大小调节（sm/md/lg 三档，CSS 变量驱动）
- [x] 日间/夜间模式（跟随系统偏好 / 手动切换，localStorage 持久化）
- [ ] 阅读进度保存（后续迭代）
- [ ] 复制/导出译文（后续迭代）

## 阻塞项

无

## 测试覆盖 (44 tests / 9 files)

```
src/services/pdfParser.test.ts          5 tests (合并段落逻辑)
src/services/settings.test.ts           4 tests (配置存取、合并、清空)
src/services/translator.test.ts         7 tests (API 调用、重试、abort、fallback)
src/components/PdfUploader.test.tsx      5 tests (上传组件交互)
src/components/SettingsPanel.test.tsx    5 tests (表单、预设选择、保存)
src/components/TranslationView.test.tsx  5 tests (渲染、双语切换、截断)
src/hooks/useTheme.test.ts              6 tests (主题/字体切换+DOM属性)
src/pages/Home.test.tsx                 2 tests (首页渲染)
src/pages/Reader.test.tsx               4 tests (空态、标题、分页、空页)
```

> 运行: `pnpm vitest run`

## 下次继续

- 阅读进度保存
- 复制/导出译文功能
- 部署到 Vercel

## 设计决策

- **纯前端方案**：PDF 解析和 API 调用全在浏览器端完成，无需后端服务器
- **API Key 本地存储**：用户自己的 API Key 存在 localStorage，不上传任何服务器
- **移动端优先**：以 430px 为设计基准宽度，同时适配更大屏幕
- **翻译引擎**：使用 OpenAI 兼容 API（优先推荐 DeepSeek，中文翻译质量好且成本低）
- **系统提示词**：内置学术翻译专用 system prompt，保证翻译质量
