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
