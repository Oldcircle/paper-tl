# Paper Translator (paper-tl)

## 概述
H5 移动端论文翻译工具——上传 PDF 论文，自动提取文本并翻译为中文，提供适合手机阅读的排版。

## GitHub
- 仓库: https://github.com/Oldcircle/paper-tl (public)
- 默认分支: main
- 本地路径与仓库根目录一一对应
- 推送方式: `git push origin main`（remote `origin` 已配置为 SSH）
- 首次发布: 2026-05-13，Phase 4 MVP 完成 + Safari ReadableStream polyfill

## 技术栈
- 语言: TypeScript
- 框架: React 19 + Vite
- 样式: Tailwind CSS 4
- PDF 解析: pdfjs-dist
- 翻译: OpenAI 兼容 API（DeepSeek / OpenAI / 其他兼容提供商）
- 包管理器: pnpm
- 部署: Vercel（纯前端 SPA）

## 项目结构
```
paper-tl/
├── src/
│   ├── main.tsx              # 入口
│   ├── App.tsx               # 路由
│   ├── pages/
│   │   ├── Home.tsx          # 首页（上传入口）
│   │   └── Reader.tsx        # 译文阅读页
│   ├── components/
│   │   ├── PdfUploader.tsx   # PDF 上传组件
│   │   ├── TranslationView.tsx # 翻译结果展示
│   │   └── SettingsPanel.tsx # API 配置面板
│   ├── services/
│   │   ├── pdfParser.ts      # PDF 文本提取
│   │   └── translator.ts     # 翻译 API 调用
│   ├── hooks/
│   │   └── useTranslation.ts # 翻译状态管理
│   └── types/
│       └── index.ts          # 类型定义
├── public/
├── CLAUDE.md
├── AGENTS.md → CLAUDE.md
├── PLAN.md
├── STATUS.md
└── README.md
```

## 开发命令
- 安装依赖: `pnpm install`
- 启动开发: `pnpm dev`
- 构建: `pnpm build`
- 预览: `pnpm preview`

## 约定
- 移动端优先设计（max-width: 430px 基准，响应式适配平板）
- 使用 React Hooks 管理状态，不引入全局状态库
- API Key 存储在 localStorage，不上传服务器
- 翻译分段发送，避免 token 超限
- 提交信息格式: `type: description`（feat/fix/refactor/docs）

## 活跃文档
- PLAN.md — 开发计划
- STATUS.md — 进度快照（上次更新: 2026-05-13）
