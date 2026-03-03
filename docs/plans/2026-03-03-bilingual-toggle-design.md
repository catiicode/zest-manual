# Zest Manual 双语 Toggle 功能设计文档

**日期**: 2026-03-03
**状态**: 待实施
**作者**: Claude + 用户协作

---

## 1. 概述

### 1.1 项目目标

将 GeoGebra 英文文档翻译为中英双语文档，支持用户通过 Toggle 按钮切换显示模式：

- **双语模式**（默认）：逐段对照显示英文和中文
- **仅中文模式**：隐藏英文内容
- **仅英文模式**：隐藏中文内容

### 1.2 设计原则

1. **与现有系统集成**：基于 Antora 构建系统，不迁移技术栈
2. **用户体验优先**：切换即时响应，状态跨页面持久化
3. **维护成本可控**：翻译格式清晰，易于批量处理
4. **渐进式实施**：先验证基础设施，再批量翻译内容

---

## 2. 架构设计

### 2.1 系统架构

```
┌─────────────────────────────────────────────────────────┐
│                    用户浏览器                            │
│  ┌─────────────────────────────────────────────────────┐│
│  │  Toggle 按钮: [双语] [中文] [English]                ││
│  ├─────────────────────────────────────────────────────┤│
│  │  [.lang-en] English content...                     ││
│  │  [.lang-zh] 中文内容...                             ││
│  └─────────────────────────────────────────────────────┘│
│        ↑ CSS 类控制显示/隐藏                            │
│        ↑ JS 读写 localStorage                          │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                    构建流程                              │
│  zh-en/*.adoc  →  Antora + 自定义UI  →  build/site/    │
│  (双语内容)        (渲染HTML+注入JS/CSS)    (静态站点)    │
└─────────────────────────────────────────────────────────┘
```

### 2.2 项目结构

```
zest-manual/
├── antora-ui/                    ← 新增：自定义 UI Bundle 源码
│   ├── src/
│   │   ├── css/
│   │   │   └── bilingual.css     ← 双语样式
│   │   ├── js/
│   │   │   └── bilingual.js      ← Toggle 逻辑
│   │   └── partials/
│   │       └── header-content.hbs ← 修改：添加按钮组
│   └── gulpfile.js
├── en/                           ← 保持不变：英文原版
├── zh-en/                        ← 双语内容
│   └── modules/ROOT/pages/
│       └── *.adoc
├── antora-playbook.yml           ← 修改：指向本地 UI Bundle
└── package.json
```

---

## 3. UI 组件设计

### 3.1 Toggle 按钮组

**位置**：页面顶部导航栏右侧

```
┌─────────────────────────────────────────────────────────┐
│ Logo  [搜索框]                    [双语] [中文] [EN]   │
└─────────────────────────────────────────────────────────┘
```

**按钮行为**：

| 按钮 | 点击效果 |
|------|----------|
| 双语 | 显示 `.lang-en` 和 `.lang-zh` |
| 中文 | 隐藏 `.lang-en`，只显示 `.lang-zh` |
| EN | 隐藏 `.lang-zh`，只显示 `.lang-en` |

### 3.2 内容块样式

```css
/* 双语模式下的视觉区分 */
.lang-en {
  /* 英文：正常显示 */
}

.lang-zh {
  /* 中文：带左边框区分 */
  border-left: 3px solid #4a90d9;
  padding-left: 1em;
  color: #333;
}

/* 语言切换 */
.lang-zh-only .lang-en { display: none; }
.lang-en-only .lang-zh { display: none; }
```

---

## 4. 数据流与状态管理

### 4.1 状态存储

```javascript
// localStorage key
const LANG_PREF_KEY = 'zest-manual-lang-pref';

// 可能的值
'bilingual'  // 默认：双语显示
'zh'         // 仅中文
'en'         // 仅英文
```

### 4.2 页面加载流程

```
页面加载
    ↓
读取 localStorage('zest-manual-lang-pref')
    ↓
   有值? ──否──→ 使用默认值 'bilingual'
    ↓是
应用对应 CSS 类到 <body>
    ↓
CSS 规则控制显示/隐藏
```

### 4.3 用户切换流程

```
用户点击 Toggle 按钮
    ↓
更新 <body> 的 class
    ↓
写入 localStorage
    ↓
页面内容立即响应（无刷新）
```

---

## 5. AsciiDoc 内容格式规范

### 5.1 基本格式

```asciidoc
= Algebra View / 代数视图
:page-en: Algebra_View
ifdef::env-github[:imagesdir: /zh-en/modules/ROOT/assets/images]

== Algebra View User Interface / 代数视图用户界面

[.lang-en]
--
By default, the _Algebra View_ is opened next to the
_xref:/Graphics_View.adoc[Graphics View]_.
--

[.lang-zh]
--
默认情况下，_代数视图 (Algebra View)_ 与
_xref:/Graphics_View.adoc[图形视图 (Graphics View)]_ 并排打开。
--
```

### 5.2 翻译规则总结

#### 需要翻译的内容

| 类别 | 处理方式 | 示例 |
|------|----------|------|
| **正文** | 放在 `[.lang-*]` 块内 | 段落、描述 |
| **标题** | 双语并列格式 | `== English / 中文` |
| **界面元素** | 中文优先 + 英文注释 | _文件菜单 (File Menu)_ |
| **NOTE/EXAMPLE** | 块内双语 | 见下方示例 |
| **命令描述** | 仅描述翻译 | 语法行不翻译 |

#### 不翻译的内容

| 类别 | 示例 | 说明 |
|------|------|------|
| **GeoGebra 命令** | `Circle((0,0), 5)` | 软件语法固定 |
| **命令语法定义** | `Circle( <Point>, <Radius> )::` | API 定义行 |
| **代数表达式** | `y = 2 x + 3` | 数学表达式 |
| **变量/对象名** | `Point A`, `f(x)` | 代码标识符 |
| **快捷键** | `[.kcode]#Ctrl#` | 键盘标识 |
| **图片 alt** | `[Mode move.svg]` | 图片替代文字 |
| **数学符号** | ⇔ ⇒ ⇐ | 通用符号 |

### 5.3 特殊块处理

#### 命令参考页

```asciidoc
Circle( <Point>, <Radius Number> )::

[.lang-en]
Yields a circle with given center and radius.

[.lang-zh]
创建具有给定圆心和半径的圆。
```

#### NOTE/EXAMPLE 块

```asciidoc
[NOTE]
====
[.lang-en]
After animating a free number, an animation button appears...

[.lang-zh]
对自由数字进行动画处理后，动画按钮会出现...
====
```

---

## 6. 实施计划

### 阶段 1: 基础设施搭建 (1-2天)

- [ ] 1.1 Fork Antora UI Bundle 到项目 `antora-ui/` 目录
- [ ] 1.2 添加 `bilingual.css`（语言块样式）
- [ ] 1.3 添加 `bilingual.js`（Toggle 逻辑 + localStorage）
- [ ] 1.4 修改 `header-content.hbs`（添加按钮组）
- [ ] 1.5 更新 `antora-playbook.yml` 指向本地 UI

### 阶段 2: 示例页面验证 (1天)

- [ ] 2.1 双语化示例页面
  - [ ] `index.adoc`（简单页面）
  - [ ] `Algebra_View.adoc`（中等复杂度）
  - [ ] `commands/Circle.adoc`（命令参考页）
- [ ] 2.2 验证 Toggle 功能正常
- [ ] 2.3 验证移动端响应式
- [ ] 2.4 调整样式和交互细节

### 阶段 3: 翻译规范与工具 (1天)

- [ ] 3.1 编写翻译规范文档
- [ ] 3.2 创建翻译模板
- [ ] 3.3 更新 `generate.js` 支持双语验证

### 阶段 4: 批量内容翻译 (持续)

- [ ] 4.1 优先翻译高频使用页面
- [ ] 4.2 命令参考页批量处理
- [ ] 4.3 持续迭代

---

## 7. 测试策略

| 测试类型 | 测试内容 | 验收标准 |
|----------|----------|----------|
| **功能测试** | Toggle 按钮切换 | 三种状态正确显示/隐藏内容 |
| **持久化测试** | localStorage 读写 | 刷新/跨页面保持选择 |
| **响应式测试** | 移动端适配 | 按钮组不遮挡内容，可正常操作 |
| **构建测试** | Antora 构建流程 | `pnpm build` 成功无报错 |
| **兼容性测试** | 浏览器支持 | Chrome/Firefox/Safari/Edge |
| **内容测试** | AsciiDoc 渲染 | 语言块正确渲染为 HTML |

---

## 8. 风险与缓解

| 风险 | 影响 | 缓解措施 |
|------|------|----------|
| Antora UI 升级兼容 | 中 | 锁定 UI Bundle 版本，定期同步官方更新 |
| 大量页面翻译工作量 | 高 | 分优先级翻译，可借助 AI 辅助翻译 |
| AsciiDoc 语法复杂 | 低 | 提供翻译模板和规范文档 |

---

## 9. 验收标准

1. Toggle 按钮点击后内容立即响应，无页面刷新
2. 中英文块有明显视觉区分
3. 目录显示双语标题，锚点跳转正常
4. 语言偏好跨页面持久化
5. 现有 `pnpm build` 命令无需修改
6. 移动端正常使用

---

## 附录：完整 AsciiDoc 示例

```asciidoc
= Algebra View / 代数视图
:page-en: Algebra_View
ifdef::env-github[:imagesdir: /zh-en/modules/ROOT/assets/images]

== Algebra View User Interface / 代数视图用户界面

[.lang-en]
--
By default, the image:16px-Menu_view_algebra.svg.png[Menu view algebra.svg,width=16,height=16]
_Algebra View_ is opened next to the image:16px-Menu_view_graphics.svg.png[Menu view graphics.svg,width=16,height=16]
_xref:/Graphics_View.adoc[Graphics View]_.
--

[.lang-zh]
--
默认情况下，image:16px-Menu_view_algebra.svg.png[Menu view algebra.svg,width=16,height=16]
_代数视图 (Algebra View)_ 与 image:16px-Menu_view_graphics.svg.png[Menu view graphics.svg,width=16,height=16]
_xref:/Graphics_View.adoc[图形视图 (Graphics View)]_ 并排打开。
--

== Creating Mathematical Objects / 创建数学对象

=== Direct Input / 直接输入

[.lang-en]
--
In the _Algebra View_ you can directly enter algebraic expressions using the
integrated _xref:/Input_Bar.adoc[Input Field]_.
--

[.lang-zh]
--
在 _代数视图_ 中，你可以使用集成的 _xref:/Input_Bar.adoc[输入栏 (Input Field)]_
直接输入代数表达式。
--

[EXAMPLE]
====
[.lang-en]
The input `++y = 2 x + 3++` gives you the linear equation in the _Algebra View_
and the corresponding line in the _Graphics View_.

[.lang-zh]
输入 `++y = 2 x + 3++` 会在 _代数视图_ 中显示线性方程，
并在 _图形视图_ 中显示对应的直线。
====

=== Commands / 命令

[.lang-en]
--
GeoGebra offers a wide range of _xref:/Commands.adoc[Commands]_ that can be used
to create objects. Just start typing the name of a _Command_ into the _Input Bar_.
--

[.lang-zh]
--
GeoGebra 提供了大量 _xref:/Commands.adoc[命令]_ 用于创建对象。
只需在 _输入栏_ 中开始输入命令名称即可。
--

[NOTE]
====
[.lang-en]
You can use the [.kcode]#Enter# key to execute the command.

[.lang-zh]
你可以使用 [.kcode]#Enter# 键执行命令。
====
```
