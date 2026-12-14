// Copyright (C) 2026 Atsora Solutions
//
// SPDX-License-Identifier: EPL-2.0

// Theme (dark / light). Loaded as a BLOCKING script in <head>, after the style sheets
// and the config files, so that the theme is set before the first paint.
//
// The colors are CSS variables (css/theme-colors.css): switching the theme is only
// toggling the class "dark" on <html>. Only the style sheets of the web components
// (pulse.exports.light.css) exist once per theme: both are in the page, and the one
// of the other theme is disabled with its attribute "media".

var themeManager = {
  _itemName: 'theme',

  // Default theme: PULSE_DEFAULT_CONFIG.general.theme, 'dark' if it is not set
  _default: function () {
    var isLight = typeof PULSE_DEFAULT_CONFIG !== 'undefined'
      && PULSE_DEFAULT_CONFIG.general
      && PULSE_DEFAULT_CONFIG.general.theme == 'light';
    return isLight ? 'light' : 'dark';
  },

  // Any value but 'dark' and 'light' is ignored, including 'default': the previous
  // versions stored it at the first visit, even if the user did not choose a theme
  current: function () {
    var stored = null;
    try {
      stored = JSON.parse(localStorage.getItem(this._itemName));
    } catch (e) { /* no storage or not valid: default theme */ }
    return (stored == 'dark' || stored == 'light') ? stored : this._default();
  },

  // Change the theme and remember it
  load: function (name) {
    try {
      localStorage.setItem(this._itemName, JSON.stringify(name));
    } catch (e) { /* no storage: the theme is only applied to this page */ }
    this._apply(name);
  },

  initialize: function () {
    this._apply(this.current());
  },

  _apply: function (name) {
    var isDark = name == 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    var setEnabled = function (id, enabled) {
      var link = document.getElementById(id);
      if (link)
        link.media = enabled ? 'all' : 'not all';
    };
    setEnabled('components-dark', isDark);
    setEnabled('components-light', !isDark);
  }
};

themeManager.initialize();
