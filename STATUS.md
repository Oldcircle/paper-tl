# Paper Translator — 状态快照

> 上次更新: 2026-05-13

## 当前进度

**Phase 1：项目脚手架** — 已完成

- [x] Vite + React 19 + TypeScript 初始化
- [x] Tailwind CSS 4 配置
- [x] 路由搭建（Home ↔ Reader）
- [x] 基础页面组件
- [x] Git 初始化并首次提交

**Phase 2：PDF 解析** — 已完成

- [x] 集成 pdfjs-dist（v5.7，Web Worker 配置）
- [x] PdfUploader 组件（拖拽 + 点击选择，文件类型校验）
- [x] PdfParser 服务（逐页提取文本，段落合并）
- [x] Vitest 测试框架配置（jsdom 环境 + testing-library）
- [x] 17 个测试全部通过（4 个测试文件）

**Phase 3：翻译引擎** — 待开始

- [ ] 封装 OpenAI 兼容 API 调用
- [ ] 实现分段翻译策略
- [ ] API Key 配置界面

## 阻塞项

无

## 测试覆盖

```
src/services/pdfParser.test.ts       5 tests (合并段落逻辑)
src/components/PdfUploader.test.tsx   5 tests (上传组件交互)
src/pages/Home.test.tsx              2 tests (首页渲染)
src/pages/Reader.test.tsx            4 tests (阅读页展示)
```

> 运行: `pnpm vitest run`

## 下次继续

1. 实现翻译 API 封装（OpenAI 兼容接口）
2. 实现分段翻译策略（按段落切分）
3. 创建 API Key 设置界面
4. 在 Reader 页面集成翻译功能

## 设计决策

- **纯前端方案**：PDF 解析和 API 调用全在浏览器端完成，无需后端服务器
- **API Key 本地存储**：用户自己的 API Key 存在 localStorage，不上传任何服务器
- **移动端优先**：以 430px 为设计基准宽度，同时适配更大屏幕
- **翻译引擎**：使用 OpenAI 兼容 API（优先推荐 DeepSeek，中文翻译质量好且成本低）
