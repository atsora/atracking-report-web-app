# pomamo-report-web-app

## Overview

Tomcat servlet using Birt to generate reports from Pomamo data


## Requirements

- From pomamo-web-components, build the exports (`yarn exports`, into about/exports) and copy into atrackingreporting/src/main/webapp:
  - scripts/pulse.exports.light.js into js
  - styles/pulse.exports.light.css into css, without the rules of the dialogs themselves (customDialog*): the reports have their own dialogs, styled in css/customwidgets.css
  - the images of images that this style sheet uses into images
  - libraries/translation_component_default.js into js

  Escape the characters that are not ASCII of these three text files (`\u00e9` in the scripts, `\e9 ` in the style sheet): the web app serves them as ISO-8859-1 (EncodingFilter of web.xml)
- Get and copy moment.js from the momentjs project into atracking.reporting/src/main/webapp/js
- Get and copy chosen.jquery.js, jsquey.js and jquery.timer.js from the jQuery prpoject into atracking.reporting/src/main/webapp/js/jquery


## License

Unless it is explicitely written in the file or specified in LICENSE, the Eclipse Public License 2.0 applies
