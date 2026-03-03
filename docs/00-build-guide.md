# 构建与预览指南

## 项目架构

本项目使用 [Antora](https://antora.org/) 构建中英双语 GeoGebra 文档站点。

### 目录结构

```
zest-manual/
├── en/                          # 英文原版内容（Antora component）
│   ├── antora.yml
│   └── modules/ROOT/pages/      # 英文页面
├── zh-en/                       # 中英双语内容（Antora component）
│   ├── antora.yml
│   └── modules/ROOT/pages/      # 双语页面
├── supplemental-ui/             # UI 定制层（叠加在官方 Antora UI 上）
│   ├── css/bilingual.css        # 双语样式 + 布局调整
│   ├── js/bilingual.js          # 语言切换逻辑
│   └── partials/                # Handlebars 模板覆盖
│       ├── head-styles.hbs      # 注入 site.css + bilingual.css
│       ├── header-content.hbs   # 清空顶部导航栏
│       ├── toolbar.hbs          # 面包屑 + 语言下拉框
│       ├── nav.hbs              # 左侧导航（移除版本选择器）
│       ├── footer-content.hbs   # 清空页脚声明
│       └── footer-scripts.hbs   # 注入 site.js + bilingual.js
├── docs/                        # 项目文档
├── antora-playbook.yml          # Antora 构建配置
└── package.json                 # 项目依赖
```

### UI 方案

采用**官方 Antora 默认 UI Bundle + supplemental_files 叠加**的方式：

- UI Bundle：直接使用官方远程 ZIP 包，无需本地构建
- `supplemental-ui/`：通过覆盖 Handlebars partials 和添加自定义 CSS/JS 实现定制
- 定制内容：隐藏顶部导航栏、页脚声明、版本选择器；添加双语切换下拉框

## 前置条件

- [Node.js](https://nodejs.org/) >= 16
- [pnpm](https://pnpm.io/)（若未安装：`npm install -g pnpm`）

## 1. 安装依赖

```bash
pnpm install
```

## 2. 构建站点

```bash
pnpm run build
```

构建完成后，HTML 静态站点输出到 `build/site/` 目录。

## 3. 本地预览

**方式 A — 内置预览服务**

```bash
pnpm run preview
```

访问 http://localhost:3000

**方式 B — 直接浏览器打开**

双击打开 `build/site/index.html` 即可。

**方式 C — Nginx**

在 `nginx.conf` 中添加：

```nginx
server {
    listen 80;
    server_name localhost;
    root /path/to/zest-manual/build/site;
    index index.html;

    location / {
        try_files $uri $uri/ $uri.html =404;
    }
}
```

## 4. 双语切换功能

页面右上角工具栏提供语言下拉框，支持三种模式：

- **双语**：同时显示中英文内容（默认）
- **中文**：仅显示中文
- **English**：仅显示英文

用户选择会通过 localStorage 持久化，跨页面保持一致。
