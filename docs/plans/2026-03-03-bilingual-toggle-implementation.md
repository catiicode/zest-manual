# Bilingual Toggle Feature Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Implement a bilingual (Chinese-English) toggle system for the Zest Manual documentation site.

**Architecture:** Custom Antora UI Bundle with CSS classes for language blocks (`[.lang-en]`, `[.lang-zh]`) and JavaScript for toggle button logic with localStorage persistence.

**Tech Stack:** Antora 3.1.0, Handlebars templates, vanilla CSS/JS, AsciiDoc

---

## Task 1: Initialize Custom Antora UI Bundle

**Files:**
- Create: `antora-ui/package.json`
- Create: `antora-ui/gulpfile.js`
- Create: `antora-ui/src/css/bilingual.css`
- Create: `antora-ui/src/js/bilingual.js`

**Step 1: Create UI bundle directory structure**

```bash
mkdir -p antora-ui/src/css antora-ui/src/js antora-ui/src/partials antora-ui/src/layouts
```

**Step 2: Create package.json for UI bundle**

Create `antora-ui/package.json`:
```json
{
  "name": "zest-manual-ui",
  "version": "1.0.0",
  "description": "Custom Antora UI for Zest Manual with bilingual support",
  "scripts": {
    "build": "gulp bundle"
  },
  "devDependencies": {
    "@antora/ui-loader": "^1.0.0",
    "gulp": "^4.0.2",
    "gulp-concat": "^2.6.1",
    "gulp-uglify": "^3.0.2",
    "gulp-clean-css": "^4.3.0",
    "gulp-zip": "^5.1.0",
    "merge-stream": "^2.0.0",
    "vinyl-fs": "^4.0.0"
  }
}
```

**Step 3: Create minimal gulpfile.js**

Create `antora-ui/gulpfile.js`:
```javascript
'use strict'

const { series, parallel, src, dest } = require('gulp')
const concat = require('gulp-concat')
const uglify = require('gulp-uglify')
const cleanCSS = require('gulp-clean-css')
const zip = require('gulp-zip')
const merge = require('merge-stream')

function buildCSS() {
  return src('src/css/*.css')
    .pipe(concat('site.css'))
    .pipe(cleanCSS())
    .pipe(dest('build/css'))
}

function buildJS() {
  return src('src/js/*.js')
    .pipe(concat('site.js'))
    .pipe(uglify())
    .pipe(dest('build/js'))
}

function copyPartials() {
  return src('src/partials/**/*.hbs')
    .pipe(dest('build/partials'))
}

function copyLayouts() {
  return src('src/layouts/**/*.hbs')
    .pipe(dest('build/layouts'))
}

function copyHelpers() {
  return src('src/helpers/**/*.js')
    .pipe(dest('build/helpers'))
}

function bundle() {
  return src('build/**/*')
    .pipe(zip('ui-bundle.zip'))
    .pipe(dest('.'))
}

exports.build = series(
  parallel(buildCSS, buildJS, copyPartials, copyLayouts, copyHelpers),
  bundle
)
exports.bundle = exports.build
exports.default = exports.build
```

**Step 4: Commit initial UI bundle setup**

```bash
git add antora-ui/package.json antora-ui/gulpfile.js
git commit -m "chore: initialize custom Antora UI bundle structure"
```

---

## Task 2: Create Bilingual CSS Styles

**Files:**
- Create: `antora-ui/src/css/bilingual.css`

**Step 1: Create bilingual.css with language block styles**

Create `antora-ui/src/css/bilingual.css`:
```css
/* ==========================================================================
   Bilingual Toggle Styles for Zest Manual
   ========================================================================== */

/* --------------------------------------------------------------------------
   Language Block Base Styles
   -------------------------------------------------------------------------- */

.lang-en,
.lang-zh {
  margin-bottom: 1rem;
}

.lang-zh {
  border-left: 3px solid #4a90d9;
  padding-left: 1em;
  margin-left: 0.5em;
}

/* Nested content within language blocks */
.lang-en > *:last-child,
.lang-zh > *:last-child {
  margin-bottom: 0;
}

/* --------------------------------------------------------------------------
   Language Toggle Button Group
   -------------------------------------------------------------------------- */

.lang-toggle {
  display: flex;
  gap: 0.25rem;
  margin-left: auto;
  align-items: center;
}

.lang-toggle-btn {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  border: 1px solid #ccc;
  background: #f5f5f5;
  cursor: pointer;
  border-radius: 3px;
  transition: all 0.2s ease;
}

.lang-toggle-btn:hover {
  background: #e5e5e5;
}

.lang-toggle-btn.active {
  background: #4a90d9;
  color: white;
  border-color: #4a90d9;
}

/* --------------------------------------------------------------------------
   Language Visibility Control
   -------------------------------------------------------------------------- */

/* Chinese only mode */
body.lang-zh-only .lang-en {
  display: none !important;
}

/* English only mode */
body.lang-en-only .lang-zh {
  display: none !important;
}

/* Bilingual mode (default) - both visible */
body.lang-bilingual .lang-en,
body.lang-bilingual .lang-zh {
  display: block;
}

/* --------------------------------------------------------------------------
   Responsive Adjustments
   -------------------------------------------------------------------------- */

@media (max-width: 768px) {
  .lang-toggle {
    margin-left: 0;
    margin-top: 0.5rem;
  }

  .lang-toggle-btn {
    padding: 0.5rem 0.75rem;
    font-size: 0.875rem;
  }

  .lang-zh {
    margin-left: 0;
    padding-left: 0.75em;
  }
}
```

**Step 2: Verify CSS file created**

```bash
cat antora-ui/src/css/bilingual.css | head -20
```
Expected: First 20 lines of CSS file showing language block styles.

**Step 3: Commit CSS styles**

```bash
git add antora-ui/src/css/bilingual.css
git commit -m "feat(ui): add bilingual CSS styles for language toggle"
```

---

## Task 3: Create Bilingual JavaScript Logic

**Files:**
- Create: `antora-ui/src/js/bilingual.js`

**Step 1: Create bilingual.js with toggle logic**

Create `antora-ui/src/js/bilingual.js`:
```javascript
;(function () {
  'use strict'

  var STORAGE_KEY = 'zest-manual-lang-pref'
  var DEFAULT_MODE = 'bilingual'
  var VALID_MODES = ['bilingual', 'zh', 'en']

  function getStoredPreference() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY)
      return VALID_MODES.indexOf(stored) !== -1 ? stored : DEFAULT_MODE
    } catch (e) {
      return DEFAULT_MODE
    }
  }

  function setStoredPreference(mode) {
    try {
      localStorage.setItem(STORAGE_KEY, mode)
    } catch (e) {
      // localStorage not available, silently fail
    }
  }

  function applyLanguageMode(mode) {
    var body = document.body
    // Remove all language mode classes
    body.classList.remove('lang-bilingual', 'lang-zh-only', 'lang-en-only')

    // Apply the appropriate class
    switch (mode) {
      case 'zh':
        body.classList.add('lang-zh-only')
        break
      case 'en':
        body.classList.add('lang-en-only')
        break
      default:
        body.classList.add('lang-bilingual')
    }

    // Update button states
    updateButtonStates(mode)
  }

  function updateButtonStates(mode) {
    var buttons = document.querySelectorAll('.lang-toggle-btn')
    buttons.forEach(function (btn) {
      var btnMode = btn.getAttribute('data-lang-mode')
      if (btnMode === mode) {
        btn.classList.add('active')
      } else {
        btn.classList.remove('active')
      }
    })
  }

  function createToggleButtons() {
    var toolbar = document.querySelector('.navbar-end') ||
                  document.querySelector('.navbar-item:last-child') ||
                  document.querySelector('.navbar')

    if (!toolbar) return

    var toggleContainer = document.createElement('div')
    toggleContainer.className = 'lang-toggle navbar-item'

    var buttons = [
      { mode: 'bilingual', label: '双语' },
      { mode: 'zh', label: '中文' },
      { mode: 'en', label: 'EN' }
    ]

    buttons.forEach(function (config) {
      var btn = document.createElement('button')
      btn.className = 'lang-toggle-btn'
      btn.setAttribute('data-lang-mode', config.mode)
      btn.textContent = config.label
      btn.addEventListener('click', function () {
        setStoredPreference(config.mode)
        applyLanguageMode(config.mode)
      })
      toggleContainer.appendChild(btn)
    })

    toolbar.appendChild(toggleContainer)
  }

  function init() {
    // Create toggle buttons
    createToggleButtons()

    // Apply stored preference
    var preference = getStoredPreference()
    applyLanguageMode(preference)
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
```

**Step 2: Verify JS file created**

```bash
cat antora-ui/src/js/bilingual.js | head -20
```
Expected: First 20 lines of JS file showing IIFE and constants.

**Step 3: Commit JavaScript logic**

```bash
git add antora-ui/src/js/bilingual.js
git commit -m "feat(ui): add bilingual toggle JavaScript with localStorage"
```

---

## Task 4: Download and Extend Antora Default UI

**Files:**
- Download: Antora default UI bundle
- Create: `antora-ui/src/partials/header-content.hbs`
- Create: `antora-ui/src/layouts/default.hbs`

**Step 1: Download Antora default UI source**

```bash
cd antora-ui
curl -L -o default-ui.zip "https://gitlab.com/antora/antora-ui-default/-/archive/master/antora-ui-default-master.zip"
unzip -q default-ui.zip
cp antora-ui-default-master/src/partials/*.hbs src/partials/
cp antora-ui-default-master/src/layouts/*.hbs src/layouts/
cp antora-ui-default-master/src/helpers/*.js src/helpers/ 2>/dev/null || mkdir -p src/helpers
cp -r antora-ui-default-master/src/css/*.css src/css/base.css 2>/dev/null || true
rm -rf antora-ui-default-master default-ui.zip
cd ..
```

**Step 2: Verify files copied**

```bash
ls antora-ui/src/partials/
ls antora-ui/src/layouts/
```
Expected: Multiple .hbs files in partials and layouts directories.

**Step 3: Commit base UI files**

```bash
git add antora-ui/src/partials/ antora-ui/src/layouts/ antora-ui/src/helpers/
git commit -m "chore(ui): add Antora default UI base files"
```

---

## Task 5: Modify Header Template for Toggle Buttons

**Files:**
- Modify: `antora-ui/src/partials/header-content.hbs`

**Step 1: Read current header-content.hbs**

```bash
cat antora-ui/src/partials/header-content.hbs
```

**Step 2: Add toggle button container to header**

Edit `antora-ui/src/partials/header-content.hbs` to add before the closing `</header>` or in the navbar area:

```handlebars
<div class="lang-toggle navbar-item">
  <button class="lang-toggle-btn" data-lang-mode="bilingual">双语</button>
  <button class="lang-toggle-btn" data-lang-mode="zh">中文</button>
  <button class="lang-toggle-btn" data-lang-mode="en">EN</button>
</div>
```

**Step 3: Commit header modification**

```bash
git add antora-ui/src/partials/header-content.hbs
git commit -m "feat(ui): add language toggle buttons to header"
```

---

## Task 6: Build UI Bundle and Update Playbook

**Files:**
- Build: `antora-ui/ui-bundle.zip`
- Modify: `antora-playbook.yml`
- Modify: `package.json`

**Step 1: Install UI bundle dependencies**

```bash
cd antora-ui && pnpm install && cd ..
```

**Step 2: Build UI bundle**

```bash
cd antora-ui && pnpm run build && cd ..
```
Expected: Creates `antora-ui/ui-bundle.zip`

**Step 3: Verify bundle created**

```bash
ls -la antora-ui/ui-bundle.zip
```
Expected: File exists with size > 0

**Step 4: Update antora-playbook.yml to use local UI**

Modify `antora-playbook.yml`:
```yaml
site:
  title: Zest Manual
  start_page: manual::index.adoc
content:
  sources:
    - url: .
      branches: HEAD
      start_paths:
        - en
        - zh-en
ui:
  bundle:
    url: ./antora-ui/ui-bundle.zip
output:
  dir: ./build/site
```

**Step 5: Update package.json build script**

Modify `package.json` to build UI first:
```json
{
  "scripts": {
    "build:ui": "cd antora-ui && pnpm run build && cd ..",
    "build:site": "antora antora-playbook.yml && node -e \"require('fs').writeFileSync('build/site/index.html','<!DOCTYPE html><meta http-equiv=refresh content=0;url=manual/en/index.html><a href=manual/en/index.html>Redirect</a>')\"",
    "build": "pnpm run build:ui && pnpm run build:site",
    "preview": "serve build/site"
  }
}
```

**Step 6: Commit configuration changes**

```bash
git add antora-playbook.yml package.json antora-ui/ui-bundle.zip
git commit -m "feat: configure local UI bundle for bilingual support"
```

---

## Task 7: Create Bilingual Sample Page - index.adoc

**Files:**
- Create: `zh-en/modules/ROOT/pages/index.adoc`

**Step 1: Create bilingual index page**

Create `zh-en/modules/ROOT/pages/index.adoc`:
```asciidoc
= GeoGebra Manual / GeoGebra 手册
:page-en: Manual

[.lang-en]
--
Welcome to the official *GeoGebra Manual*. Here you can find help for using
the free dynamic mathematics software GeoGebra.
--

[.lang-zh]
--
欢迎使用官方 *GeoGebra 手册*。在这里你可以找到使用免费动态数学软件
GeoGebra 的帮助信息。
--

== Getting Started / 入门指南

[.lang-en]
--
GeoGebra is dynamic mathematics software for all levels of education that
brings together geometry, algebra, spreadsheets, graphing, statistics and
calculus in one easy-to-use package.
--

[.lang-zh]
--
GeoGebra 是一款适用于各级教育的动态数学软件，它将几何、代数、电子表格、
图形、统计和微积分集成在一个易于使用的软件包中。
--

== Key Features / 主要功能

[.lang-en]
--
* Interactive geometry environment
* Algebraic input and visualization
* Spreadsheet view with statistical tools
* 3D graphics capabilities
* CAS (Computer Algebra System)
--

[.lang-zh]
--
* 交互式几何环境
* 代数输入和可视化
* 带统计工具的电子表格视图
* 3D 图形功能
* CAS（计算机代数系统）
--
```

**Step 2: Verify file created**

```bash
cat zh-en/modules/ROOT/pages/index.adoc | head -30
```

**Step 3: Commit sample page**

```bash
git add zh-en/modules/ROOT/pages/index.adoc
git commit -m "feat(content): add bilingual index page sample"
```

---

## Task 8: Create Bilingual Sample Page - Algebra_View.adoc

**Files:**
- Create: `zh-en/modules/ROOT/pages/Algebra_View.adoc`

**Step 1: Create bilingual Algebra View page**

Create `zh-en/modules/ROOT/pages/Algebra_View.adoc`:
```asciidoc
= Algebra View / 代数视图
:page-en: Algebra_View
ifdef::env-github[:imagesdir: /zh-en/modules/ROOT/assets/images]

[.lang-en]
--
The image:16px-Menu_view_algebra.svg.png[Algebra View,width=16,height=16]
*Algebra View* shows algebraic representations of objects and is one of the
primary views in GeoGebra.
--

[.lang-zh]
--
image:16px-Menu_view_algebra.svg.png[代数视图,width=16,height=16]
*代数视图 (Algebra View)* 显示对象的代数表示，是 GeoGebra 的主要视图之一。
--

== Opening the Algebra View / 打开代数视图

[.lang-en]
--
By default, the _Algebra View_ is opened next to the
xref:Graphics_View.adoc[Graphics View]. You can open it via the
_View Menu_ or by pressing [.kcode]#Ctrl# + [.kcode]#Shift# + [.kcode]#A#.
--

[.lang-zh]
--
默认情况下，_代数视图_ 与 xref:Graphics_View.adoc[图形视图 (Graphics View)]
并排打开。你可以通过 _视图菜单 (View Menu)_ 或按
[.kcode]#Ctrl# + [.kcode]#Shift# + [.kcode]#A# 来打开它。
--

== Creating Objects / 创建对象

[.lang-en]
--
In the _Algebra View_ you can directly enter algebraic expressions using the
integrated _Input Field_.
--

[.lang-zh]
--
在 _代数视图_ 中，你可以使用集成的 _输入栏 (Input Field)_ 直接输入代数表达式。
--

[EXAMPLE]
====
[.lang-en]
The input `y = 2 x + 3` gives you the linear equation in the _Algebra View_
and the corresponding line in the _Graphics View_.

[.lang-zh]
输入 `y = 2 x + 3` 会在 _代数视图_ 中显示线性方程，
并在 _图形视图_ 中显示对应的直线。
====

[NOTE]
====
[.lang-en]
You can use the [.kcode]#Enter# key to execute the command.

[.lang-zh]
你可以使用 [.kcode]#Enter# 键执行命令。
====
```

**Step 2: Commit Algebra View sample**

```bash
git add zh-en/modules/ROOT/pages/Algebra_View.adoc
git commit -m "feat(content): add bilingual Algebra View page sample"
```

---

## Task 9: Update Navigation for Bilingual Content

**Files:**
- Modify: `zh-en/modules/ROOT/nav.adoc`

**Step 1: Create navigation file**

Create/Update `zh-en/modules/ROOT/nav.adoc`:
```asciidoc
* xref:index.adoc[首页 / Home]
* xref:Algebra_View.adoc[代数视图 / Algebra View]
```

**Step 2: Commit navigation**

```bash
git add zh-en/modules/ROOT/nav.adoc
git commit -m "feat(content): add bilingual navigation structure"
```

---

## Task 10: Build and Test

**Files:**
- None (verification only)

**Step 1: Run full build**

```bash
pnpm run build
```
Expected: Build completes without errors, creates `build/site/` directory.

**Step 2: Start preview server**

```bash
pnpm run preview
```
Expected: Server starts on http://localhost:3000

**Step 3: Manual verification checklist**

Open browser and verify:
- [ ] Toggle buttons appear in header
- [ ] Clicking "双语" shows both English and Chinese
- [ ] Clicking "中文" hides English content
- [ ] Clicking "EN" hides Chinese content
- [ ] Chinese blocks have blue left border
- [ ] Preference persists after page refresh
- [ ] Preference works across page navigation

**Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete bilingual toggle implementation

- Custom Antora UI bundle with toggle buttons
- CSS styles for language blocks with visual distinction
- JavaScript for toggle logic with localStorage persistence
- Sample bilingual pages (index, Algebra_View)
- Updated build configuration"
```

---

## Summary

| Task | Description | Files |
|------|-------------|-------|
| 1 | Initialize UI bundle | `antora-ui/package.json`, `gulpfile.js` |
| 2 | Create CSS styles | `bilingual.css` |
| 3 | Create JS logic | `bilingual.js` |
| 4 | Download Antora base UI | partials, layouts, helpers |
| 5 | Modify header template | `header-content.hbs` |
| 6 | Build bundle & config | `ui-bundle.zip`, `antora-playbook.yml` |
| 7 | Sample page: index | `zh-en/.../index.adoc` |
| 8 | Sample page: Algebra | `zh-en/.../Algebra_View.adoc` |
| 9 | Navigation | `zh-en/.../nav.adoc` |
| 10 | Build & test | Verification |

**Total commits:** 10
**Estimated time:** 2-3 hours
