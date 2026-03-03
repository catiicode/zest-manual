# Zest Zh-En Manual

## 项目介绍
本项目是将 `GeoGebra` 的英语文档翻译为中英双语文档，方便中文用户的使用。

## 技术架构
- 使用 Antora 3.1 构建静态文档站点
- UI 方案：官方 Antora 默认 UI Bundle + `supplemental-ui/` 叠加定制
- 双语内容通过 AsciiDoc role 属性 `[.lang-en]` / `[.lang-zh]` 标记
- 语言切换通过 JS 控制 body class，配合 CSS 显示/隐藏对应语言块
- 用户语言偏好通过 localStorage 持久化

## 展示要求
1. 默认展示中英双语内容，可通过工具栏下拉框切换为仅中文或仅英文
2. 布局：左侧导航 + 中间内容 + 右侧目录，无顶部黑色导航栏和页脚声明

## 关键目录
- `en/` — 英文原版内容
- `zh-en/` — 中英双语翻译内容
- `supplemental-ui/` — UI 定制（CSS/JS/Handlebars partials）
- `docs/` — 翻译规范、模板、构建指南

## 翻译规则
详见 `docs/translation-guide.md`

## 翻译计划与进度
- 翻译计划文档：`docs/plans/2026-03-03-translation-plan.md`
- 该计划将 740 个待翻译文件分为 10 个批次，按用户使用频率排列优先级
- 每次恢复翻译工作前，先读取计划文档确认当前进度
- 翻译进度通过计划文档中的状态标记（⬜/🔄/✅）追踪

## 翻译执行要点
- 翻译模板：`docs/template-page.adoc`（普通页面）、`docs/template-command.adoc`（命令页面）
- 构建命令：`pnpm run build`
- 验证脚本：`node generate.js`（检查双语块匹配等）
- 每完成一批翻译需同步更新 `zh-en/modules/ROOT/nav.adoc` 导航文件
