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
