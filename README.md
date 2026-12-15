# pomamo-report-web-app

## Overview

Tomcat servlet using Birt to generate reports from Pomamo data


## Requirements

- Import the web components: in atracking-web, build their exports with `./build-exports.sh`, then here run `./import-web-components.sh`.
  It copies the script, the style sheet, the translation catalog and the images into atrackingreporting/src/main/webapp, with the adaptations of the web app:
  the rules of the dialogs of the components are removed (the reports have their own dialogs, styled in css/customwidgets.css),
  and the characters that are not ASCII are escaped (the web app serves its files as ISO-8859-1, EncodingFilter of web.xml)
- Get and copy moment.js from the momentjs project into atrackingreporting/src/main/webapp/js (min/moment.min.js, version 2.30.1 as the web components),
  and the locales of the languages of the web app (locale/fr.js, de.js and ja.js) into js/moment-locales.js, followed by `moment.locale('en');`.
  Escape their characters that are not ASCII, as for the web components
- Get and copy chosen.jquery.js, jsquey.js and jquery.timer.js from the jQuery prpoject into atracking.reporting/src/main/webapp/js/jquery


## License

Unless it is explicitely written in the file or specified in LICENSE, the Eclipse Public License 2.0 applies
