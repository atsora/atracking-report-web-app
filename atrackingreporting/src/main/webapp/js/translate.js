/*
 * Copyright (C) 2026 Atsora Solutions
 *
 * SPDX-License-Identifier: EPL-2.0
 */

/**
 * Text in the current language. The texts are set in WEB-INF/jsp/fragment/translations.jsp
 * @param key key in messages*.properties, without the prefix js.
 * @param arguments that follow: values of {0}, {1}...
 */
function tr(key) {
  var args = arguments;
  var text = REPORT_TRANSLATION[key];
  if (text == null) {
    console.error('missing translation: ' + key);
    return key;
  }
  return text.replace(/\{(\d+)\}/g, function (match, i) {
    var value = args[parseInt(i) + 1];
    return value == null ? '' : value;
  });
}

// Same as tr(), to insert the text in html code, including in an attribute
function trHtml(key) {
  return tr.apply(null, arguments).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// Options of the library "chosen" with the texts in the current language
function chosenOptions(options) {
  return $.extend({
    placeholder_text_single: tr('selectOption'),
    placeholder_text_multiple: tr('selectOptions'),
    no_results_text: tr('noResult')
  }, options);
}
