# 搜索功能实现计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 为 Zest Manual 添加纯客户端全文搜索功能，支持中英文关键字搜索，无需后端服务。

**Architecture:** 使用 `@antora/lunr-extension` 扩展在构建时生成搜索索引（`search-index.js`），运行时 Lunr.js 在浏览器端完成全文匹配。搜索输入框放在 toolbar 中语言下拉按钮左侧。扩展自动提供 `search-ui.js`、`lunr.js`、`search.css` 和 `search-scripts.hbs` partial，我们只需配置扩展、添加 HTML 输入框、引入 partial、并补充自定义样式。

**Tech Stack:** Antora 3.1, @antora/lunr-extension 1.0.0-alpha.13, @node-rs/jieba (中文分词), pnpm

---

### Task 1: 配置 antora-playbook.yml 注册搜索扩展

**Files:**
- Modify: `antora-playbook.yml`

**Step 1: 添加扩展配置**

在 `antora-playbook.yml` 顶部添加 `antora.extensions` 配置块：

```yaml
antora:
  extensions:
  - require: '@antora/lunr-extension'
    languages: [en, zh]
site:
  title: Zest Manual
  # ... rest unchanged
```

**Step 2: 验证构建不报错**

Run: `pnpm run build`
Expected: 构建成功，`build/site/search-index.js` 文件生成

**Step 3: Commit**

```bash
git add antora-playbook.yml
git commit -m "feat: register @antora/lunr-extension with Chinese support"
```

---

### Task 2: 添加搜索输入框到 toolbar

**Files:**
- Modify: `supplemental-ui/partials/toolbar.hbs`

**Step 1: 在语言下拉按钮之前插入搜索框**

完整的 `toolbar.hbs` 内容：

```handlebars
<div class="toolbar" role="navigation">
<button class="nav-toggle"></button>
  <a href="{{or siteRootPath (or site.url '/')}}" class="home-link"></a>
<nav class="breadcrumbs" aria-label="breadcrumbs">
{{#with page.breadcrumbs}}
  <ul>
  {{#each this}}
    <li><a href="{{{url}}}">{{content}}</a></li>
  {{/each}}
  </ul>
{{/with}}
</nav>
<div class="search-box" id="search-field">
  <span class="search-icon">
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
  </span>
  <input id="search-input" type="text" placeholder="搜索文档..." />
</div>
<div class="lang-dropdown" id="lang-dropdown">
  <button class="lang-dropdown-btn" id="lang-dropdown-btn">
    <span class="lang-current">双语</span>
    <span class="lang-arrow">▾</span>
  </button>
  <div class="lang-dropdown-menu" id="lang-dropdown-menu">
    <button class="lang-option" data-lang-mode="bilingual">双语</button>
    <button class="lang-option" data-lang-mode="zh">中文</button>
    <button class="lang-option" data-lang-mode="en">English</button>
  </div>
</div>
</div>
```

关键点：
- 容器 `div.search-box` 使用 `id="search-field"`（扩展 JS 需要此 ID）
- 输入框使用 `id="search-input"`（扩展 JS 需要此 ID）
- 搜索框放在 `</nav>` 之后、`<div class="lang-dropdown">` 之前

**Step 2: Commit**

```bash
git add supplemental-ui/partials/toolbar.hbs
git commit -m "feat: add search input to toolbar before language dropdown"
```

---

### Task 3: 引入搜索脚本 partial

**Files:**
- Modify: `supplemental-ui/partials/footer-scripts.hbs`

**Step 1: 添加 search-scripts partial 引入**

完整的 `footer-scripts.hbs` 内容：

```handlebars
<script id="site-script" src="{{{uiRootPath}}}/js/site.js" data-ui-root-path="{{{uiRootPath}}}"></script>
<script src="{{uiRootPath}}/js/bilingual.js"></script>
{{#if env.SITE_SEARCH_PROVIDER}}
{{> search-scripts}}
{{/if}}
```

关键点：
- `{{> search-scripts}}` 引入扩展自动提供的 `search-scripts.hbs` partial
- `env.SITE_SEARCH_PROVIDER` 由扩展在构建时自动设为 `'lunr'`
- 该 partial 负责加载 `lunr.js`、`lunr-languages.js`、`search-ui.js` 和 `search-index.js`

**Step 2: Commit**

```bash
git add supplemental-ui/partials/footer-scripts.hbs
git commit -m "feat: include search-scripts partial in footer"
```

---

### Task 4: 添加搜索框和结果列表的自定义样式

**Files:**
- Modify: `supplemental-ui/css/bilingual.css`

**Step 1: 在文件末尾添加搜索样式**

在 `bilingual.css` 的 `/* Responsive */` 部分之前，添加以下 CSS 块：

```css
/* --------------------------------------------------------------------------
   Search Box - Inline in Toolbar
   -------------------------------------------------------------------------- */

.toolbar .search-box {
  position: relative;
  display: flex;
  align-items: center;
  margin-left: auto;
  margin-right: 8px;
}

.search-box .search-icon {
  position: absolute;
  left: 8px;
  display: flex;
  align-items: center;
  color: #999;
  pointer-events: none;
}

#search-input {
  padding: 4px 10px 4px 28px;
  font-size: 12px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  transition: all 0.15s ease;
  line-height: 1.4;
  width: 160px;
  outline: none;
}

#search-input:focus {
  border-color: #4a90d9;
  box-shadow: 0 0 0 2px rgba(74,144,217,0.2);
  width: 220px;
}

#search-input::placeholder {
  color: #aaa;
}

/* Override extension search-result dropdown positioning */
.search-result-dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: auto;
  margin-top: 4px;
  width: 420px;
  max-height: 480px;
  overflow-y: auto;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  z-index: 200;
}

.search-result-item {
  padding: 8px 12px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background 0.1s ease;
}

.search-result-item:hover {
  background: #f5f8fc;
}

.search-result-item:last-child {
  border-bottom: none;
}

.search-result-document-title {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin-bottom: 2px;
}

.search-result-document-hit a {
  font-size: 12px;
  color: #666;
  text-decoration: none;
  display: block;
}

.search-result-document-hit a:hover {
  color: #4a90d9;
}

.search-result-highlight {
  background: #fff3cd;
  padding: 0 1px;
  border-radius: 2px;
}

.search-result-component-header {
  padding: 6px 12px;
  font-size: 11px;
  font-weight: 600;
  color: #888;
  text-transform: uppercase;
  background: #fafafa;
  border-bottom: 1px solid #eee;
}
```

关键点：
- `.toolbar .search-box` 使用 `margin-left: auto` 将搜索框推到右侧面包屑之后
- `.lang-dropdown` 现在不再需要 `margin-left: auto`（搜索框已占据该位置）
- 输入框 focus 时宽度扩展到 220px
- 搜索结果下拉框宽 420px，最多高 480px（约可容纳 30 条结果）

**Step 2: 移除 `.toolbar .lang-dropdown` 的 `margin-left: auto`**

将 `.toolbar .lang-dropdown` 的 `margin-left: auto` 改为移除（因为搜索框已经有了 `margin-left: auto`）：

```css
.toolbar .lang-dropdown {
  position: relative;
}
```

**Step 3: 添加移动端响应式样式**

在已有的 `@media (max-width: 768px)` 块中追加：

```css
  #search-input {
    width: 120px;
  }

  #search-input:focus {
    width: 160px;
  }

  .search-result-dropdown-menu {
    width: 300px;
  }
```

**Step 4: Commit**

```bash
git add supplemental-ui/css/bilingual.css
git commit -m "feat: add search box and result dropdown styles"
```

---

### Task 5: 构建并验证搜索功能

**Step 1: 运行构建**

Run: `pnpm run build`
Expected: 构建成功，无报错

**Step 2: 检查生成文件**

Run: `ls -la build/site/search-index.js`
Expected: 文件存在，大小 > 0

Run: `ls build/site/_/js/vendor/lunr.js`
Expected: 文件存在

**Step 3: 启动预览服务**

Run: `pnpm run preview`
Expected: 浏览器打开后能看到搜索框在语言下拉左侧，输入关键字能搜索到结果

**Step 4: Commit（如有最终调整）**

```bash
git add -A
git commit -m "feat: complete client-side search with Chinese support"
```
