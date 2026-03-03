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

    // Update dropdown display
    updateDropdownDisplay(mode)
  }

  function updateDropdownDisplay(mode) {
    // Update current label
    var currentLabel = document.querySelector('.lang-current')
    if (currentLabel) {
      currentLabel.textContent = MODE_LABELS[mode] || MODE_LABELS[DEFAULT_MODE]
    }

    // Update active state on options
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

    // Toggle dropdown on button click
    btn.addEventListener('click', function (e) {
      e.stopPropagation()
      dropdown.classList.toggle('open')
    })

    // Close dropdown when clicking outside
    document.addEventListener('click', function () {
      dropdown.classList.remove('open')
    })

    // Handle option selection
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

  function init() {
    // Initialize dropdown
    initDropdown()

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
