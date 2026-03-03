# Zest Manual 翻译规范

## 1. 文件命名与元数据

### 文件位置
双语页面放在 `zh-en/modules/ROOT/pages/` 下，文件名与英文原版**完全一致**。

### 文件头格式
```asciidoc
= English Title / 中文标题
:page-en: Original_File_Name
ifdef::env-github[:imagesdir: /zh-en/modules/ROOT/assets/images]
```

- `= ` 后的标题采用 `English / 中文` 双语并列
- `:page-en:` 保持与英文原版一致，用于翻译追踪
- `imagesdir` 指向 `zh-en` 目录

---

## 2. 双语内容标记格式

### 2.1 普通段落

英文段落后紧跟中文段落，各自用 `[.lang-en]` / `[.lang-zh]` 标记：

```asciidoc
[.lang-en]
--
The _Graphics View_ displays the graphical representation of objects.
--

[.lang-zh]
--
_图形视图 (Graphics View)_ 显示对象的图形表示。
--
```

### 2.2 章节标题

标题采用双语并列格式，**不放在语言块内**：

```asciidoc
== Creating Mathematical Objects / 创建数学对象

=== Direct Input / 直接输入
```

原因：保证目录导航、锚点跳转正常工作。

### 2.3 带锚点的标题

英文原版中 `[#anchor]` 格式的标题，保留锚点：

```asciidoc
== [#Creating_Mathematical_Objects]#Creating Mathematical Objects / 创建数学对象#
```

### 2.4 NOTE / EXAMPLE 块

语言标记放在块内部：

```asciidoc
[NOTE]
====
[.lang-en]
You can use the [.kcode]#Enter# key to execute the command.

[.lang-zh]
你可以使用 [.kcode]#Enter# 键执行命令。
====
```

### 2.5 列表内容

整个列表放在语言块内：

```asciidoc
[.lang-en]
--
* Interactive geometry environment
* Algebraic input and visualization
* 3D graphics capabilities
--

[.lang-zh]
--
* 交互式几何环境
* 代数输入和可视化
* 3D 图形功能
--
```

### 2.6 表格

整个表格放在语言块内，分别制作中英版本：

```asciidoc
[.lang-en]
--
|===
| Column A | Column B
| Value 1  | Value 2
|===
--

[.lang-zh]
--
|===
| 列 A | 列 B
| 值 1  | 值 2
|===
--
```

### 2.7 命令参考页（commands/*.adoc）

命令语法行**不翻译**，仅翻译描述文字：

```asciidoc
Circle( <Point>, <Radius Number> )::

[.lang-en]
  Yields a circle with given center and radius.

[.lang-zh]
  创建具有给定圆心和半径的圆。

Circle( <Point>, <Point> )::

[.lang-en]
  Yields a circle with given center through a given point.

[.lang-zh]
  创建经过给定点、以给定点为圆心的圆。
```

### 2.8 图片

图片本身不放在语言块内（中英文共享同一图片）。但如果图片有说明文字，说明文字需要双语：

```asciidoc
image:314px-Graphics-View.png[Graphics-View.png,width=314,height=220]

[.lang-en]
Graphics View

[.lang-zh]
图形视图
```

内联图片（图标）直接保留在段落中，不单独处理：

```asciidoc
[.lang-en]
--
The image:16px-Menu_view_graphics.svg.png[Graphics View,width=16,height=16]
_Graphics View_ displays objects.
--

[.lang-zh]
--
image:16px-Menu_view_graphics.svg.png[Graphics View,width=16,height=16]
_图形视图 (Graphics View)_ 显示对象。
--
```

---

## 3. 翻译内容规则

### 3.1 需要翻译的内容

| 类别 | 处理方式 | 示例 |
|------|----------|------|
| 正文段落 | `[.lang-en]` / `[.lang-zh]` 块 | 所有描述性文字 |
| 章节标题 | 双语并列 | `== English / 中文` |
| 列表项 | 整个列表放在语言块内 | 功能列表、步骤列表 |
| NOTE/EXAMPLE | 块内双语 | 注释、示例说明 |
| 命令描述 | 仅描述翻译，语法不翻译 | Circle 命令描述 |
| 界面元素名称 | 中文优先 + 英文注释 | _文件菜单 (File Menu)_ |

### 3.2 不翻译的内容

| 类别 | 示例 | 说明 |
|------|------|------|
| GeoGebra 命令语法 | `Circle((0,0), 5)` | 软件语法固定 |
| 命令语法定义行 | `Circle( <Point>, <Radius> )::` | API 定义 |
| 代数表达式 | `y = 2 x + 3`, `A1=1` | 数学表达式 |
| 变量/对象名 | `Point A`, `f(x)`, `_A1_`, `_B2_` | 代码标识符 |
| 快捷键 | `[.kcode]#Ctrl#`, `[.kcode]#Shift#` | 键盘标识 |
| 图片引用 | `image:16px-Mode_move.svg.png[...]` | AsciiDoc 语法 |
| 图片 alt 文字 | `[Mode move.svg,width=20]` | 保持原样 |
| 数学符号 | ⇔ ⇒ ⇐ | 通用符号 |
| xref 链接目标 | `xref:/Graphics_View.adoc[...]` | 链接路径不变 |
| 文件格式 | `.txt`, `.csv`, `.dat` | 技术标识 |
| 行内代码 | `++x = 0++`, `++A1 = x y++` | 代码内容 |

### 3.3 界面元素翻译策略

GeoGebra 有官方中文版，界面元素名称采用**中文优先 + 英文注释**：

| 英文原文 | 翻译方式 |
|----------|----------|
| _Graphics View_ | _图形视图 (Graphics View)_ |
| _Algebra View_ | _代数视图 (Algebra View)_ |
| _Spreadsheet View_ | _电子表格视图 (Spreadsheet View)_ |
| _CAS View_ | _CAS 视图 (CAS View)_ |
| _Input Bar_ | _输入栏 (Input Bar)_ |
| _Properties Dialog_ | _属性对话框 (Properties Dialog)_ |
| _Context Menu_ | _上下文菜单 (Context Menu)_ |
| _Style Bar_ | _样式栏 (Style Bar)_ |
| _Toolbar_ | _工具栏 (Toolbar)_ |
| _View Menu_ | _视图菜单 (View Menu)_ |
| _Move Tool_ | _移动工具 (Move Tool)_ |
| _Undo / Redo_ | _撤销 / 重做 (Undo / Redo)_ |

**首次出现**时使用完整格式 `中文 (English)`，**后续出现**可省略英文注释只写中文。

### 3.4 xref 链接文字翻译

链接目标路径不变，链接显示文字在中文块中翻译：

```asciidoc
[.lang-en]
--
See xref:/Customizing_the_Graphics_View.adoc[Customizing the Graphics View].
--

[.lang-zh]
--
参见 xref:/Customizing_the_Graphics_View.adoc[自定义图形视图]。
--
```

---

## 4. 格式检查清单

翻译完成后，检查以下项目：

- [ ] 文件头 `:page-en:` 值与英文原版文件名一致
- [ ] 每个 `[.lang-en]` 块后都有对应的 `[.lang-zh]` 块
- [ ] 章节标题使用 `English / 中文` 双语并列格式
- [ ] 命令语法行未被翻译
- [ ] 快捷键保持原样
- [ ] 图片引用路径正确
- [ ] xref 链接目标路径未被修改
- [ ] 界面元素首次出现使用 `中文 (English)` 格式
- [ ] 代数表达式和代码未被翻译
- [ ] NOTE/EXAMPLE 块内的语言标记格式正确
