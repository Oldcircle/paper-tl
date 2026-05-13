# Paper Translator — 状态快照

> 上次更新: 2026-05-13

## 当前进度

**Phase 0：项目初始化** — 进行中

- [x] 项目目录创建
- [x] 文档创建（CLAUDE.md, PLAN.md, STATUS.md, README.md）
- [ ] 项目脚手架搭建（Vite + React + TS + Tailwind）
- [ ] Git 初始化

## 阻塞项

无

## 下次继续

1. 执行 `pnpm create vite paper-tl --template react-ts` 初始化项目
2. 配置 Tailwind CSS 4
3. 创建基础页面路由
4. 初始化 Git 仓库

## 设计决策

- **纯前端方案**：PDF 解析和 API 调用全在浏览器端完成，无需后端服务器
- **API Key 本地存储**：用户自己的 API Key 存在 localStorage，不上传任何服务器，消除隐私顾虑
- **移动端优先**：以 430px 为设计基准宽度，同时适配更大屏幕
- **翻译引擎**：使用 OpenAI 兼容 API（优先推荐 DeepSeek，中文翻译质量好且成本低）
