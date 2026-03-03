;(function () {
  'use strict'

  var STORAGE_KEY = 'zest-manual-lang-pref'
  var DEFAULT_MODE = 'bilingual'
  var VALID_MODES = ['bilingual', 'zh', 'en']
  var MODE_LABELS = {
    'bilingual': '双语',
    'zh': '中文',
    'en': 'English'
  }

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
    body.classList.remove('lang-bilingual', 'lang-zh-only', 'lang-en-only')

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

    updateDropdownDisplay(mode)
  }

  function updateDropdownDisplay(mode) {
    var currentLabel = document.querySelector('.lang-current')
    if (currentLabel) {
      currentLabel.textContent = MODE_LABELS[mode] || MODE_LABELS[DEFAULT_MODE]
    }

    var options = document.querySelectorAll('.lang-option')
    options.forEach(function (opt) {
      var optMode = opt.getAttribute('data-lang-mode')
      if (optMode === mode) {
        opt.classList.add('active')
      } else {
        opt.classList.remove('active')
      }
    })
  }

  function initDropdown() {
    var dropdown = document.querySelector('.lang-dropdown')
    var btn = document.getElementById('lang-dropdown-btn')
    var menu = document.getElementById('lang-dropdown-menu')

    if (!dropdown || !btn || !menu) return

    btn.addEventListener('click', function (e) {
      e.stopPropagation()
      dropdown.classList.toggle('open')
    })

    document.addEventListener('click', function () {
      dropdown.classList.remove('open')
    })

    var options = menu.querySelectorAll('.lang-option')
    options.forEach(function (opt) {
      opt.addEventListener('click', function (e) {
        e.stopPropagation()
        var mode = opt.getAttribute('data-lang-mode')
        setStoredPreference(mode)
        applyLanguageMode(mode)
        dropdown.classList.remove('open')
      })
    })
  }

  function initSearchResultLimit() {
    var MAX_RESULTS = 30
    var container = document.querySelector('.search-result-dropdown-menu')
    if (!container) {
      var searchField = document.getElementById('search-field')
      if (!searchField) return
      var observer = new MutationObserver(function (mutations) {
        mutations.forEach(function (m) {
          m.addedNodes.forEach(function (node) {
            if (node.classList && node.classList.contains('search-result-dropdown-menu')) {
              observeResults(node, MAX_RESULTS)
            }
          })
        })
      })
      observer.observe(searchField, { childList: true })
    } else {
      observeResults(container, MAX_RESULTS)
    }
  }

  function observeResults(container, max) {
    var trimming = false
    var observer = new MutationObserver(function () {
      if (trimming) return
      var items = container.querySelectorAll('.search-result-item')
      if (items.length <= max) return
      trimming = true
      for (var i = max; i < items.length; i++) {
        items[i].remove()
      }
      trimming = false
    })
    observer.observe(container, { childList: true, subtree: true })
  }

  function init() {
    initDropdown()
    initSearchResultLimit()
    var preference = getStoredPreference()
    applyLanguageMode(preference)
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
