// Copyright (C) 2009-2023 Lemoine Automation Technologies
// Copyright (C) 2023-2026 Atsora Solutions
//
// SPDX-License-Identifier: Apache-2.0

var ATSORA_LOCALE_COMPONENT_CATALOG = ATSORA_LOCALE_COMPONENT_CATALOG || { default: {}, fr: {}, de: {}, ja: {} };
var ATSORA_LOCALE_CATALOG = ATSORA_LOCALE_CATALOG || { default: {}, fr: {}, de: {}, ja: {} };

var ATSORA_COMPONENT_CATALOG = ATSORA_COMPONENT_CATALOG || {};
var ATSORA_CATALOG = ATSORA_CATALOG || {};

// - Default translation

// App translations - should be completed in app code

ATSORA_LOCALE_CATALOG.default.general = {
  title: 'Atsora Tracking',
  roles: {
    operator: 'Operator',
    manager: 'Manager',
    maintenance: 'Maintenance',
    live: 'Live',
    support: 'Support',
    dev: 'Dev',
    liveadmin: 'Live'
  },
  toolLabels: {
    exp: 'only expired',
    in1h: 'expiring in the next hour',
    in2h: 'expiring in the next 2 hours',
    in4h: 'expiring in the next 4 hours',
    in8h: 'expiring in the next 8 hours',
    in12h: 'expiring in the next 12 hours'
  }
};

/*
 * Components translations
 */
ATSORA_LOCALE_COMPONENT_CATALOG.default = {
  homeBtn: 'Home',
  changebutton: 'Change',
  contactsupport: 'Please contact the support team',
  loadingDots: 'Loading...',
  noDataTooOld: 'N/A',
  missingconfiguration: 'Missing configuration',
  errorColon: 'Error: ',
  errorTitle: 'Error',
  errorWhileSaving: 'Error while saving',
  timeoutError: 'Timeout',
  waitingPath: 'Waiting for path',
  error: {
    emptyRange: 'Empty range',
    emptyPeriod: 'Empty period',
    invalidMachineId: 'Invalid machine-id',
    invalidRange: 'Invalid range',
    missingMachineContext: 'Missing machine context',
    missingMotionContext: 'Missing motion context',
    missingParam: 'Missing param',
    missingRange: 'Missing range',
    missingWhen: 'Missing when',
    noData: 'No data',
    noDataAvailable: 'No data available',
    noFlowDefined: 'No flow is defined. Please contact support',
    noMachineOrGroupToDisplay: 'No machine or group to display',
    selectMachine: 'Please select a machine',
    selectMachineGroup: 'Please select a machine or a group of machines',
  },
  checkconfigupdate: {
    configChanged: 'Configuration on server has changed'
  },
  checkversion: {
    versionChanged: 'Version has changed'
  },
  checkcurrenttime: {
    syncTime: 'Please synchronize date and time'
  },
  checkserveraccess: {
    errorDatabaseAccess: 'Please check database access',
    errorServerAccess: 'Please check server access'
  },
  checkpath: {
    errorServerAccessOrPath: 'Please check server access (or path)',
    skipWebService: 'Skip web service path'
  },
  currentcncvalue: {
    noDataTooOld: 'N/A'
  },
  currenticoncncalarm: {
    iconTooltip: ' ' // Never used because specific alarm tooltip
  },
  currenticonnextstop: {
    iconTooltip: 'next stop'
  },
  currenticonunansweredreason: {
    iconTooltip: 'unanswered machine status'
  },
  currenticonworkinformation: {
    iconTooltip: 'undefined job or operation'
  },
  currenttool: {
    noDataTooOld: 'N/A'
  },
  currentsequence: {
    noDataTooOld: '-', // N/A'
  },
  cyclesinperiod: {
    missing: 'Missing',
    saveSerialNumber: 'Save serial number'
  },
  datetimerange: {
    emptyPeriodError: 'Empty period',
    emptyPeriodMessage: 'Warning! Empty period',
    endAfterMaxError: 'End date/time is after maximum allowed date/time',
    endBeforeMinError: 'End date/time is before minimum allowed date/time',
    endBeforeStartError: 'End date/time is before start date/time',
    endNotValidError: 'End date/time is not valid',
    fromNow: 'From now on, with no end',
    invalidDatesError: 'Please, input valid dates',
    noEnd: 'No end date',
    selectAnd: ' and ',
    selectBetween: 'Select period between ',
    selectFrom: 'Select period from ',
    splitPeriod: 'Split a period',
    selectPeriod: 'Select a period',
    startAfterMaxError: 'Start date/time is after maximum allowed date/time',
    startBeforeMinError: 'Start date/time is before minimum allowed date/time',
    startNotValidError: 'Start date/time is not valid'
  },
  detailedcncvaluesat: {
    true: 'true',
    false: 'false'
  },
  detailedreasonat: {
    seeAllReasons: "Click to see all reasons"
  },
  detailedalarmsat: {
    focused: 'Focused',
    unknown: 'Unknown',
    ignored: 'Ignored'
  },
  detailsViewSubTitles: {
    reason: 'reason',
    machinemode: 'machine mode',
    machinestatetemplate: 'scheduled status',
    observationstate: 'planned state',
    operationcycle: 'cycle',
    productionstate: 'production state',
    shift: 'shift',
    cncvalue: 'cnc value',
    cncalarms: 'cnc alarms',
    workinfo: 'job',
    sequence: 'machining sequence',
    isofile: 'NC program',
    partgoal: 'Nb pieces'
  },
  groupArray: {
    noMachine: 'No machine in selection'
  },
  lastmachinestatus: {
    currentReasonColon: 'Current reason:',
    pastReasonData: 'Past reason details',
    pastTooltip: 'Look or change past reason details',
    tooOld: 'Reason is too old'
  },
  lastmachinestatetemplate: {
    scheduledStatus: 'Scheduled status:'
  },
  lastserialnumber: {
    missing: 'Missing',
    noCycle: 'No Cycle',
    currentserialnumber: 'Serial Number: ',
    pastserialnumber: 'Past data',
    currentTooltip: 'change current serial number',
    pastTooltip: 'past serial number',
    save: 'Save serial number',
    selectPeriod: 'Select a period'
  },
  lastworkinformation: {
    noOperation: ' ',
    pastdata: 'Past data',
    pastTooltip: ''
  },
  lastworkinformationbar: {
    noOperation: 'No operation',
    pastdata: 'Past data',
    pastTooltip: ''
  },
  loginchangepassword: {
    invalidPassword: 'Invalid password',
    newPasswordsMismatch: 'The new passwords should be the same !',
    user: 'User:',
    oldPassword: 'Old password:',
    newPassword: 'New password:',
  },
  loginchangepasswordbutton: {
    changePassword: 'Change password'
  },
  loginconnection: {
    user: 'User: :',
    connectWith: 'Connect with '
  },
  loginpassword: {
    deniedError: 'Invalid user name or password',
    noRoleError: 'No role defined for this login. Please, change configuration',
    user: 'User:',
    password: 'Password:',
    stayConnected: 'Stay connected',
    loginButton: 'Login'
  },
  loginpasswordbutton: {
    login: 'Login',
    label: 'Login with user/password',
    tooltip: 'Login Password'
  },
  machinedisplay: {
    invalidMachineGroup: 'Invalid machine or group'
  },
  machinemodecolorlegend: {
    title: 'Machine mode'
  },
  machinemodecolorlegends: {
    title: 'Machine mode'
  },
  machinemodelegends: {
    title: 'Machine mode'
  },
  machineselection: {
    selectedTitle: 'Selected',
    clearButton: 'Clear',
    dynamicKey: 'DYNAMIC',
    errorMissingUnique: 'Please select one machine',
    errorMissing: 'Please select at least one machine',
    errorMissingGroup: 'Please select at least one group',
    errorMissingMachineInGroup: 'Please select groups including at least one machine',
    groupKey: 'G',
    groupsButton: 'by group',
    machineKey: 'M',
    machinesButton: 'by machine',
    noMachineSelection: 'No machine selection',
    noSelectedMachine: 'No selected machine',
    noSelection: 'No selection',
    previewMachines: 'Preview machines',
    searchDots: 'Search...',
    selectMachine: 'Select a machine',
    selectMachines: 'Select machines',
    selectedGroups: 'Selected groups',
    selectedMachines: 'Selected machines',
    serverUnreachable: 'Server unreachable',
    switchToMachineSelection: 'Switch to machine selection'
  },
  message: {
    reload: 'Reload'
  },
  machinetab: {
    previousMachine: 'Previous machine',
    nextMachine: 'Next machine',
    serverUnreachable: 'Server unreachable'
  },
  machinetabnav: {
    previousMachine: 'Previous machine',
    nextMachine: 'Next machine'
  },
  milestonesadd: {
    addButton: 'ADD',
    shortDescriptionColon: 'Short description: ',
    whenColon: 'When: '
  },
  milestonesmanager: {
    add: 'Add milestone',
    day: 'Day',
    description: 'Description',
    errorRemove: 'Error in removing an item',
    machine: 'Machine'
  },
  oeegauge: {
    oee: 'OEE',
    ooe: 'OOE',
    teep: 'TEEP'
  },
  performancetarget: {
    target: 'Target'
  },
  periodmanager: {
    today: 'Today'
  },
  periodtoolbar: {
    dialogTitle: 'Setting date/time range',
    dayBtn: 'day',
    shiftBtn: 'shift',
    weekBtn: 'week',
    monthBtn: 'month',
    quarterBtn: 'quarter',
    semesterBtn: 'semester',
    yearBtn: 'year',
    emptyPeriodError: 'Empty period',
    endAfterMaxError: 'End date/time is after maximum allowed date/time',
    endBeforeMinError: 'End date/time is before minimum allowed date/time',
    endBeforeStartError: 'End date/time is before start date/time',
    endNotValidError: 'End date/time is not valid',
    startAfterMaxError: 'Start date/time is after maximum allowed date/time',
    startBeforeMinError: 'Start date/time is before minimum allowed date/time',
    startNotValidError: 'Start date/time is not valid'
  },
  production: {
    actual: 'Actual',
    target: 'Target',
    preposition: 'at'
  },
  productionshiftgoal: {
    productionshiftgoal: 'Production shift goal'
  },
  productionstatelegend: {
    title: 'Production state'
  },
  productionstatelegends: {
    title: 'Production state'
  },
  productiontrackergraph: {
    parts: 'parts'
  },
  productiontrackertable: {
    actual: 'actual',
    capacity: 'capacity',
    cumulative: 'cumulative',
    hourly: 'hourly',
    partsToMachine: 'parts to machine',
    reserveCapacity: 'reserve capacity',
    summary: 'summary',
    target: 'target',

  },
  productionmachiningstatus: {
    outOfShift: 'Out of shift',
    shift: 'Shift',
    notavailable: 'Not Available'
  },
  progressbar: {
    processingTitle: 'Processing...'
  },
  reasongroups: {
    title: 'Reason',
    textidleDefaultValue: 'Idle . short stop . Stop',
    idleTime: 'Idle time'
  },
  reasonslotlist: {
    idle: 'Idle',
    motion: 'Motion',
    allPeriodsClassified: 'All periods are classified',
    noPeriod: 'No selectable period on the specified range',
    sectionTimeRangeTitle: 'Select a time range',
    sectionPeriodTitle: 'Select one or more idle periods',
    sectionReasonTitle: 'Apply a reason on the selected period(s)',
    optionIdentified: 'Show identified idle periods',
    optionRunning: 'Show running periods',
  },
  unansweredreasonnumber: {
    dataToClassified: 'stop to be classified',
    dataToClassifiedPlural: 'stops to be classified',
    pastReasonData: 'Past reason details',
    pastTooltip: 'Look or change past reason details',
  },
  unansweredreasonslotlist: {
    idle: 'Idle',
    motion: 'Motion',
    noPeriod: 'No selectable period on the specified range',
    allReasons: 'All reasons',
    defineReason: 'Set reason',
    sectionTimeRangeTitle: 'Select a time range',
    sectionPeriodTitle: 'Select one or more idle periods',
    sectionReasonTitle: 'Apply a reason on the selected period(s)',
    optionIdentified: 'Show identified idle periods',
    optionRunning: 'Show running periods',
    advanced: 'Advanced',
    seeAllReasons: 'See all reasons',
  },
  classifiedreasonslotlist: {
    idle: 'Idle',
    motion: 'Motion',
    noPeriod: 'No selectable period on the specified range',
    allPeriodsClassified: 'All stop periods are classified',
    defineReason: 'Set reason',
    advanced: 'Advanced',
    seeUnansweredOnly: 'Unanswered only',
  },
  reportdatetime: {
    typeExplicit: 'From... to...',
    typeSince: 'Since...',
    typePast: 'Past',
    typeCurrent: 'Current',
    unitHours: 'hour(s)',
    unitShifts: 'shift(s)',
    unitDays: 'day(s)',
    unitWeeks: 'week(s)',
    unitMonths: 'month(s)',
    unitQuarters: 'quarter(s)',
    unitYears: 'year(s)',
    current1Hour: '1 hour',
    current1Shift: '1 shift',
    currentToday: 'today',
    currentTodayYesterday: 'today + yesterday',
    current1Week: '1 week',
    current2Weeks: '2 weeks',
    current1Month: '1 month',
    current1Quarter: '1 quarter',
    current1Year: '1 year',
    invalidGroupDisplayForm: 'Invalid groupDisplayForm',
    invalidGroupName: 'Invalid groupName',
    invalidDataType: 'Invalid dataType',
  },
  runninglegends: {
    title: 'Activity state',
    textidle: 'Idle . short stop . Stop',
    textrunning: 'Running'
  },
  savemachinestatetemplate: {
    changeMachineStateButton: 'Change machine state',
    changeMachineStateTitle: 'Change machine state',
    switch: 'Switch to '
  },
  savereason: {
    applicableReasons: 'Applicable reasons',
    apply: 'Apply',
    applyWithComment: 'Apply with comment',
    comment: 'comment',
    currentReasonColon: 'Current reason:  ',
    errorNoDetails: 'Please add a comment',
    machineColon: 'Machine: ',
    modesColon: 'Modes: ',
    multiple: 'multiple',
    noPeriod: 'No period',
    noSelectedPeriod: 'No period is selected',
    nSelectedPeriods: 'selected periods',
    periodColon: 'Period: ',
    periods: 'periods',
    reasonColon: 'Reason: ',
    reasonDetailsTitle: 'Reason details',
    resetReasonButton: 'Back to default',
    saveReasonTitle: 'Set reason',
    selectedPeriodsColon: 'Selected period(s): ',
    split: 'Split',
    withComment: 'with comment'
  },
  savescrapreason: {
    submitbutton: 'Submit',
    detailsbutton: 'With details',
    machineColon: 'Machine: ',
    reasonColon: 'Reason: ',
    scrapreasons: 'scrap classification',
    reasonDetailsTitle: 'Reason details',
    errorNoDetails: 'Please add a comment',
    validparts: 'Valid parts',
    noreason: 'No scrap reason is configured for this machine'
  },
  scrapclassification: {
    title: 'Declare scrap',
    partcount: 'Part count: ',
    scrapcount: 'Scrap count: ',
    unproducedcount: 'Unproduced count: ',
    setupcount: 'Set-up parts: ',
    noOperation: 'No operation',
  },
  scrapstatus: {
    shiftscrap: 'Shift scrap',
    dayscrap: 'Day scrap',
    scrapDeclaration: 'Scrap Declaration'
  },
  saveserialnumber: {
    serialNumberPlaceholder: 'Serial number...'
  },
  sequencebar: {
    'sequence': 'Sequence '
  },
  setupmachine: {
    noOperation: 'No operation',
    setupsince: 'setup since: '
  },
  stopclassification: {
    title: 'Stops',
    options: 'Advanced Options',
    reasonDetailsTitle: 'Reason details',
  },
  reasoncommentdialog: {
    machineColon: 'Machine: ',
    periodColon: 'Period: ',
    reasonColon: 'Reason: ',
  },
  taskslist: {
    Late: 'Late',
    lateTextAfter: 'ago',
    lateTextBefore: '',
    Todo: 'To do',
    todoTextAfter: 'left',
    todoTextBefore: '',
    Upcoming: 'Upcoming',
    upcomingTextAfter: '',
    upcomingTextBefore: 'in',
    type: {
      ITaskTemplateMaintenance: 'Maintenance',
      ITaskTemplateQuality: 'Quality',
      ITaskTemplateDocAck: 'Documentation',
      ITaskTemplateShiftChangeAck: 'Shift start',
      ITaskTemplateShiftChangeMessage: 'Shift end'
    }
  },
  task: {
    Late: 'Late',
    Todo: 'To do',
    Upcoming: 'Upcoming',
  },
  toollifemachine: {
    noOperation: 'No operation'
  },
  tr: {
    invalidKey: 'Invalid key',
  },
  saveworkinfo: {
    WorkInfoTitle: 'Work information'
  },
  rotationprogress: {
    page: 'Page'
  },
  partproductionstatuspie: {
    noProductionInformation: 'No production information for this machine / group'
  },
  validatetoken: {
    noRoleDefined: 'No role defined for this login. Please, change configuration.'
  },
  workexplorer: {
    checkLimits: 'Check limits',
    fillMandatoryField: 'Fill mandatory field !',
    reload: 'Reload',
    saveNew: 'Save New'
  },
  workinfoslotlist: {
    noOperation: 'No Operation',
    missingOperation: 'Missing Operation',
    missing: 'Missing',
    headerTimeRange: '1. Time range',
    headerWorkInformations: '2. Work informations periods'
  },
  workselection: {
    searchPlaceholder: 'Search...'
  }
};

// - fr translation

ATSORA_LOCALE_CATALOG.fr.general = {
  title: 'Atsora Tracking',
  roles: {
    operator: 'Op\u00e9rateur',
    manager: 'Manager',
    maintenance: 'Maintenance',
    live: 'Live',
    support: 'Support',
    dev: 'Dev',
    liveadmin: 'Live'
  },
  toolLabels: {
    exp: 'seulement expir\u00e9s',
    in1h: "expir\u00e9s dans l'heure",
    in2h: 'expir\u00e9s les 2 prochaines heures',
    in4h: 'expir\u00e9s les 4 prochaines heures',
    in8h: 'expir\u00e9s les 8 prochaines heures',
    in12h: 'expir\u00e9s les 12 prochaines heures'
  }
};

/*
 * Components translations
 */
ATSORA_LOCALE_COMPONENT_CATALOG.fr = {
  changebutton: 'Changer',
  contactsupport: "Pri\u00e8re de consulter l'\u00e9quipe support",
  loadingDots: 'En chargement...',
  noDataTooOld: 'N/D',
  missingconfiguration: 'Configuration manquante',
  errorColon: 'Erreur : ',
  errorTitle: 'Erreur',
  errorWhileSaving: "Erreur lors de l'enregistrement",
  timeoutError: 'D\u00e9lai d\u00e9pass\u00e9',
  waitingPath: 'En attente du chemin',
  homeBtn: 'accueil',
  error: {
    emptyRange: 'Plage vide',
    emptyPeriod: 'P\u00e9riode vide',
    invalidMachineId: 'machine-id invalide',
    invalidRange: 'Plage invalide',
    missingMachineContext: 'Attribut machine-context manquant',
    missingMotionContext: 'Attribut motion-context manquant',
    missingParam: 'Attribut param manquant',
    missingRange: 'P\u00e9riode manquante',
    missingWhen: 'Attribut when manquant',
    selectMachine: 'Pri\u00e8re de s\u00e9lectionner une machine',
    selectMachineGroup: 'Pri\u00e8re de s\u00e9lectionner une machine ou un groupe de machines',
    noData: 'Pas de donn\u00e9es',
    noDataAvailable: 'Aucune donn\u00e9e disponible',
    noFlowDefined: "Aucun flux n'est d\u00e9fini. Pri\u00e8re de contacter le support",
    noMachineOrGroupToDisplay: 'Pas de machine ou de groupe de machines \u00e0 afficher'
  },
  checkconfigupdate: {
    configChanged: 'La configuration du serveur a chang\u00e9'
  },
  checkversion: {
    versionChanged: 'La version a chang\u00e9'
  },
  checkcurrenttime: {
    syncTime: "Pri\u00e8re de synchroniser la date et l'heure"
  },
  checkpath: {
    errorServerAccessOrPath: "Pri\u00e8re de v\u00e9rifier l'acc\u00e8s au serveur (ou le chemin)",
    skipWebService: 'Ignorer le chemin du service web'
  },
  checkserveraccess: {
    errorDatabaseAccess: "Pri\u00e8re de v\u00e9rifier l'acc\u00e8s \u00e0 la base de donn\u00e9es",
    errorServerAccess: "Pri\u00e8re de v\u00e9rifier l'acc\u00e8s au serveur"
  },
  currentcncvalue: {
    noDataTooOld: 'N/D'
  },
  currenticoncncalarm: {
    iconTooltip: ' ' // Never used because specific alarm tooltip
  },
  currenticonnextstop: {
    iconTooltip: 'prochain arr\u00eat'
  },
  currenticonunansweredreason: {
    iconTooltip: '\u00e9tat machine non renseign\u00e9'
  },
  currenticonworkinformation: {
    iconTooltip: 'ordre de fabrication non d\u00e9fini'
  },
  currenttool: {
    noDataTooOld: 'N/D'
  },
  currentsequence: {
    noDataTooOld: '-', // N/A'
  },
  cyclesinperiod: {
    missing: 'Manquant',
    saveSerialNumber: 'Enregistrer le num\u00e9ro de s\u00e9rie'
  },
  datetimerange: {
    emptyPeriodError: 'P\u00e9riode vide',
    emptyPeriodMessage: "Attention! La p\u00e9riode s\u00e9lectionn\u00e9e est vide",
    endAfterMaxError: 'La date de fin est post\u00e9rieure \u00e0 la date maximum autoris\u00e9e',
    endBeforeMinError: 'La date de fin est ant\u00e9rieure \u00e0 la date minimum autoris\u00e9e',
    endBeforeStartError: 'La date de fin est ant\u00e9rieure \u00e0 la date de d\u00e9but',
    endNotValidError: 'La date de fin n\u2019est pas valide',
    fromNow: '\u00c0 partir de maintenant, sans fin',
    invalidDatesError: 'Les dates ne sont pas valides',
    noEnd: 'Pas de date de fin',
    selectAnd: ' et ',
    selectBetween: 'S\u00e9lectionner la p\u00e9riode entre ',
    selectFrom: 'S\u00e9lectionner la p\u00e9riode apr\u00e8s ',
    splitPeriod: 'Couper une p\u00e9riode',
    selectPeriod: 'S\u00e9lectionner une p\u00e9riode',
    startAfterMaxError: 'La date de d\u00e9but est post\u00e9rieure \u00e0 la date maximum autoris\u00e9e',
    startBeforeMinError: 'La date de d\u00e9but est ant\u00e9rieure \u00e0 la date minimum autoris\u00e9e',
    startNotValidError: 'La date de d\u00e9but n\u2019est pas valide'
  },
  detailedcncvaluesat: {
    true: 'vrai',
    false: 'faux'
  },
  detailedreasonat: {
    seeAllReasons: "Cliquer pour voir toutes les raisons"
  },
  detailedalarmsat: {
    focused: 'Critiques',
    unknown: 'Inconnues',
    ignored: 'Ignor\u00e9es'
  },
  detailsViewSubTitles: {
    reason: "raison",
    machinemode: "mode d'ex\u00e9cution",
    machinestatetemplate: "calendrier de planification",
    observationstate: '\u00e9tat planifi\u00e9',
    operationcycle: 'cycle',
    productionstate: '\u00e9tat de production',
    shift: '\u00e9quipe',
    cncvalue: 'donn\u00e9e cnc',
    cncalarms: 'alarmes cnc',
    workinfo: 'info de fabrication',
    sequence: "s\u00e9quence d'usinage",
    isofile: "programme d'usinage",
    partgoal: 'nb pi\u00e8ces / objectif'
  },
  groupArray: {
    noMachine: 'Aucune machine dans la s\u00e9lection'
  },
  lastmachinestatus: {
    currentReasonColon: 'Raison courante :',
    pastReasonData: "Raisons pass\u00e9es",
    pastTooltip: 'Consulter ou changer une raison pass\u00e9e',
    tooOld: 'La raison est trop ancienne'
  },
  lastmachinestatetemplate: {
    scheduledStatus: '\u00c9tat planifi\u00e9 : '
  },
  lastserialnumber: {
    missing: 'Manquant',
    noCycle: 'Pas de cycle',
    currentserialnumber: 'Num\u00e9ro de s\u00e9rie : ',
    pastserialnumber: 'Donn\u00e9es pass\u00e9es',
    currentTooltip: "Changer le num\u00e9ro de s\u00e9rie courant",
    pastTooltip: 'num\u00e9ros de s\u00e9rie pass\u00e9s',
    save: 'Sauver le num\u00e9ro de s\u00e9rie',
    selectPeriod: 'S\u00e9lectionner une p\u00e9riode'
  },
  lastworkinformation: {
    noOperation: ' ',
    pastdata: 'Donn\u00e9es pass\u00e9es',
    pastTooltip: ''
  },
  lastworkinformationbar: {
    noOperation: "Pas d'op\u00e9ration",
    pastdata: 'Donn\u00e9es pass\u00e9es',
    pastTooltip: ''
  },
  loginchangepassword: {
    invalidPassword: 'Mot de passe invalide',
    newPasswordsMismatch: 'Les nouveaux mots de passe doivent \u00eatre identiques !',
    user: 'Utilisateur :',
    oldPassword: 'Ancien mot de passe :',
    newPassword: 'Nouveau mot de passe :',
  },
  loginchangepasswordbutton: {
    changePassword: 'Changer le mot de passe'
  },
  loginconnection: {
    user: 'Utilisateur :',
    connectWith: 'Connecter avec '
  },
  loginpassword: {
      deniedError: 'Utilisateur ou mot de passe invalide',
      noRoleError: 'Aucun role defini pour ce login. Merci de verifier la configuration',
    user: 'Utilisateur :',
    password: 'Mot de passe :',
    stayConnected: 'Rester connect\u00e9',
    loginButton: 'Se connecter'
  },
  loginpasswordbutton: {
    login: 'Se connecter',
    label: 'Connexion utilisateur',
    tooltip: 'Connexion utilisateur'
  },
  machinedisplay: {
    invalidMachineGroup: 'Machine ou groupe invalide'
  },
  machinemodecolorlegend: {
    title: 'Mode machine'
  },
  machinemodecolorlegends: {
    title: 'Mode machine'
  },
  machinemodelegends: {
    title: 'Mode machine'
  },
  machineselection: {
    selectedTitle: 'S\u00e9lectionn\u00e9es',
    clearButton: 'R\u00e9initialiser',
    dynamicKey: 'DYNAMIQUE',
    errorMissingUnique: 'Pri\u00e8re de s\u00e9lectionner une machine',
    errorMissing: 'Pri\u00e8re de s\u00e9lectionner au-moins une machine',
    errorMissingGroup: 'Pri\u00e8re de s\u00e9lectionner au-moins un groupe',
    errorMissingMachineInGroup: 'Pri\u00e8re de s\u00e9lectionner des groupes qui incluent au-moins une machine',
    groupKey: 'G',
    groupsButton: 'par groupe',
    machineKey: 'M',
    machinesButton: 'par machine',
    noMachineSelection: 'Pas de s\u00e9lection de machine',
    noSelectedMachine: 'Pas de machine s\u00e9lectionn\u00e9e',
    noSelection: 'Pas de s\u00e9lection',
    previewMachines: 'Aper\u00e7u des machines',
    searchDots: 'Rechercher...',
    selectMachine: 'S\u00e9lectionner une machine',
    selectMachines: 'S\u00e9lectionner des machines',
    selectedGroups: 'Groupes s\u00e9lectionn\u00e9s',
    selectedMachines: 'Machines s\u00e9lectionn\u00e9es',
    serverUnreachable: 'Serveur injoignable',
    switchToMachineSelection: 'Passer \u00e0 la s\u00e9lection de machines'
  },
  message: {
    reload: 'Recharger'
  },
  machinetab: {
    previousMachine: 'Machine pr\u00e9c\u00e9dente',
    nextMachine: 'Machine suivante',
    serverUnreachable: 'Serveur inaccessible'
  },
  machinetabnav: {
    previousMachine: 'Machine pr\u00e9c\u00e9dente',
    nextMachine: 'Machine suivante'
  },
  milestonesadd: {
    addButton: 'AJOUTER',
    shortDescriptionColon: 'Courte description : ',
    whenColon: 'Quand : '
  },
  milestonesmanager: {
    add: 'Ajouter un jalon',
    day: 'Jour',
    description: 'Description',
    errorRemove: 'Erreur en enlevant un jalon',
    machine: 'Machine'
  },
  oeegauge: {
    oee: 'TRS',
    ooe: 'TRG',
    teep: 'TRE'
  },
  performancetarget: {
    target: 'Objectif'
  },
  periodmanager: {
    today: 'Aujourd\'hui'
  },
  periodtoolbar: {
    dayBtn: 'journ\u00e9e',
    shiftBtn: '\u00e9quipe',
    weekBtn: 'semaine',
    monthBtn: 'mois',
    quarterBtn: 'trimestre',
    semesterBtn: 'semestre',
    yearBtn: 'ann\u00e9e',
    dialogTitle: "Entrer l'intervalle de temps",
    emptyPeriodError: 'P\u00e9riode vide',
    endAfterMaxError: 'La date de fin est post\u00e9rieure \u00e0 la date maximum autoris\u00e9e',
    endBeforeMinError: 'La date de fin est ant\u00e9rieure \u00e0 la date minimum autoris\u00e9e',
    endBeforeStartError: 'La date de fin est ant\u00e9rieure \u00e0 la date de d\u00e9but',
    endNotValidError: 'La date de fin n\u2019est pas valide',
    startAfterMaxError: 'La date de d\u00e9but est post\u00e9rieure \u00e0 la date maximum autoris\u00e9e',
    startBeforeMinError: 'La date de d\u00e9but est ant\u00e9rieure \u00e0 la date minimum autoris\u00e9e',
    startNotValidError: 'La date de d\u00e9but n\u2019est pas valide'
  },
  production: {
    actual: 'Production',
    target: 'Objectif',
    preposition: '\u00e0'
  },
  productionshiftgoal: {
    productionshiftgoal: 'Objectif fin d\'\u00e9quipe'
  },
  productionstatelegend: {
    title: '\u00c9tat de production'
  },
  productionstatelegends: {
    title: '\u00c9tat de production'
  },
  productiontrackergraph: {
    parts: 'pi\u00e8ces'
  },
  productiontrackertable: {
    actual: 'courant',
    capacity: 'capacit\u00e9',
    cumulative: 'cumulatif',
    hourly: 'par heure',
    partsToMachine: 'pi\u00e8ces \u00e0 usiner',
    reserveCapacity: 'capacit\u00e9 de r\u00e9serve',
    summary: 'r\u00e9sum\u00e9',
    target: 'objectif',
  },
  productionmachiningstatus: {
    outOfShift: 'Hors \u00e9quipe',
    shift: '\u00c9quipe',
    notavailable: 'Non disponible'
  },
  progressbar: {
    processingTitle: 'En cours de traitement....'
  },
  reasongroups: {
    title: "Raison",
    textidleDefaultValue: 'Arr\u00eat\u00e9e',
    idleTime: "Temps d'inactivit\u00e9"
  },
  reasonslotlist: {
    idle: 'Arr\u00eat\u00e9e',
    motion: 'En mouvement',
    allPeriodsClassified: 'Toutes les p\u00e9riodes sont classifi\u00e9es',
    noPeriod: 'Pas de p\u00e9riode possible sur la place sp\u00e9cifi\u00e9e',
    sectionTimeRangeTitle: 'Selectionner une p\u00e9riode de temps',
    sectionPeriodTitle: 'Selectionner une ou plusieurs p\u00e9riodes',
    sectionReasonTitle: 'Classifier la/les p\u00e9riode(s) s\u00e9lectionn\u00e9e(s)',
    optionIdentified: 'Montrer les p\u00e9riodes classifi\u00e9es',
    optionRunning: 'Montrer les p\u00e9riodes actives',
  },
  unansweredreasonnumber: {
    dataToClassified: 'arr\u00eat \u00e0 classifier',
    dataToClassifiedPlural: 'arr\u00eats \u00e0 classifier',
    pastReasonData: "Raisons pass\u00e9es",
    pastTooltip: "Consulter ou changer une raison pass\u00e9e",
  },
  unansweredreasonslotlist: {
    idle: 'Arr\u00eat\u00e9e',
    motion: 'En mouvement',
    noPeriod: 'Pas de p\u00e9riode possible sur la place sp\u00e9cifi\u00e9e',
    allReasons: 'Toutes les raisons',
    defineReason: 'D\u00e9finir la raison',
    sectionTimeRangeTitle: 'Selectionner une p\u00e9riode de temps',
    sectionPeriodTitle: 'Selectionner une ou plusieurs p\u00e9riodes',
    sectionReasonTitle: 'Classifier la/les p\u00e9riode(s) s\u00e9lectionn\u00e9e(s)',
    optionIdentified: 'Montrer les p\u00e9riodes classifi\u00e9es',
    optionRunning: 'Montrer les p\u00e9riodes actives',
    advanced: 'Gestion avanc\u00e9e',
    seeAllReasons: 'Voir toutes les raisons',
    seeUnansweredOnly: 'Non classifi\u00e9es uniquement',
  },
  classifiedreasonslotlist: {
    idle: 'Arr\u00eat\u00e9e',
    motion: 'En mouvement',
    noPeriod: 'Pas de p\u00e9riode possible sur la place sp\u00e9cifi\u00e9e',
    allPeriodsClassified: 'Toutes les p\u00e9riodes sont classifi\u00e9es',
    defineReason: 'D\u00e9finir la raison',
    advanced: 'Gestion avanc\u00e9e',
    seeUnansweredOnly: 'Non classifi\u00e9es uniquement',
    seeAllReasons: 'Voir toutes les raisons',
  },
  reportdatetime: {
    typeExplicit: "De... \u00e0...",
    typeSince: 'Depuis...',
    typePast: 'Pass\u00e9',
    typeCurrent: 'En cours',
    unitHours: 'heure(s)',
    unitShifts: '\u00e9quipe(s)',
    unitDays: 'jour(s)',
    unitWeeks: 'semaine(s)',
    unitMonths: 'mois',
    unitQuarters: 'trimestre(s)',
    unitYears: 'ann\u00e9e(s)',
    current1Hour: '1 heure',
    current1Shift: '1 \u00e9quipe',
    currentToday: "aujourd'hui",
    currentTodayYesterday: "aujourd'hui + hier",
    current1Week: '1 semaine',
    current2Weeks: '2 semaines',
    current1Month: '1 mois',
    current1Quarter: '1 trimestre',
    current1Year: '1 an',
    invalidGroupDisplayForm: 'Attribut groupDisplayForm invalide',
    invalidGroupName: 'Nom de groupe invalide',
    invalidDataType: 'Type de donn\u00e9e invalide',
  },
  runninglegends: {
    title: "\u00c9tat d'activit\u00e9",
    textidle: 'Arr\u00eat\u00e9e',
    textrunning: 'Active'
  },
  savemachinestatetemplate: {
    changeMachineStateButton: "Changer les \u00e9tats planifi\u00e9s",
    changeMachineStateTitle: "Changer les \u00e9tats planifi\u00e9s",
    switch: "Passer \u00e0 un autre \u00e9tat planifi\u00e9"
  },
  savereason: {
    applicableReasons: 'Raisons possibles',
    apply: 'S\u00e9lectionner',
    applyWithComment: 'S\u00e9lectionner avec commentaire',
    comment: 'commentaire',
    currentReasonColon: 'Raison courante : ',
    errorNoDetails: "Pri\u00e8re d'ajouter un commentaire",
    machineColon: 'Machine : ',
    modesColon: 'Modes : ',
    multiple: 'multiple',
    noPeriod: 'Pas de p\u00e9riode',
    nSelectedPeriods: 'p\u00e9riodes s\u00e9lectionn\u00e9es',
    noSelectedPeriod: 'Pas de p\u00e9riodes s\u00e9lectionn\u00e9es',
    periodColon: 'P\u00e9riode : ',
    periods: 'p\u00e9riodes',
    reasonColon: 'Raison : ',
    reasonDetailsTitle: 'D\u00e9tails des raisons',
    resetReasonButton: 'R\u00e9initialiser',
    saveReasonTitle: 'Renseigner une raison',
    selectedPeriodsColon: 'P\u00e9riode(s) s\u00e9lectionn\u00e9e(s) : ',
    split: 'Couper',
    withComment: 'avec commentaire'
  },
  savescrapreason: {
    submitbutton: 'Valider',
    detailsbutton: 'Avec commentaires',
    machineColon: 'Machine: ',
    reasonColon: 'Raison: ',
    scrapreasons: 'Classification des rebuts',
    reasonDetailsTitle: 'D\u00e9tails de la raison',
    errorNoDetails: 'Veuillez ajouter un commentaire',
    validparts: 'Pi\u00e8ces valides',
    noreason: 'Aucune raison de rebut n\'est configur\u00e9e pour cette machine'
  },
  scrapclassification: {
    title: 'Declarer un rebut',
    partcount: 'Nombre de pi\u00e8ces : ',
    scrapcount: 'Nombre de rebuts : ',
    unproducedcount: 'Pi\u00e8ces non-produites : ',
    setupcount: 'Pi\u00e8ces de r\u00e9glage : ',
    noOperation: "Pas d'op\u00e9ration",
  },
  scrapstatus: {
    shiftscrap: 'Rebuts d\'\u00e9quipe',
    dayscrap: 'Rebuts du jour',
    scrapDeclaration: 'D\u00e9clarer rebuts'
  },
  saveserialnumber: {
    serialNumberPlaceholder: 'Num\u00e9ro de s\u00e9rie...'
  },
  sequencebar: {
    sequence: 'S\u00e9quence '
  },
  setupmachine: {
    noOperation: "Pas d'op\u00e9ration",
    setupsince: "En r\u00e9glage depuis :"
  },
  stopclassification: {
    title: 'Arr\u00eats',
    options: 'Options Avanc\u00e9es',
    reasonDetailsTitle: 'D\u00e9tails des raisons',
  },
  reasoncommentdialog: {
    machineColon: 'Machine : ',
    periodColon: 'P\u00e9riode : ',
    reasonColon: 'Raison : ',
  },
  taskslist: {
    Late: 'En retard',
    lateTextAfter: '',
    lateTextBefore: 'il y a',
    Todo: 'A faire',
    todoTextAfter: '',
    todoTextBefore: 'encore',
    Upcoming: '\u00c0 venir',
    upcomingTextAfter: '',
    upcomingTextBefore: 'dans',
    type: {
      ITaskTemplateMaintenance: 'Maintenance',
      ITaskTemplateQuality: 'Qualit\u00e9',
      ITaskTemplateDocAck: 'Documentation',
      ITaskTemplateShiftChangeAck: 'D\u00e9but de poste',
      ITaskTemplateShiftChangeMessage: 'Fin de poste'
    }
  },
  task: {
    Late: 'En retard',
    Todo: 'A faire',
    Upcoming: '\u00c0 venir',
  },
  toollifemachine: {
    noOperation: "Pas d'op\u00e9ration"
  },
  tr: {
    invalidKey: "Cl\u00e9 invalide",
  },
  saveworkinfo: {
    WorkInfoTitle: 'Ordre de fabrication / Op\u00e9ration'
  },
  rotationprogress: {
    page: 'Page'
  },
  partproductionstatuspie: {
    noProductionInformation: "Pas d'information de production pour cette machine / ce groupe"
  },
  validatetoken: {
    noRoleDefined: "Aucun r\u00f4le d\u00e9fini pour cet identifiant. Pri\u00e8re de modifier la configuration."
  },
  workexplorer: {
    checkLimits: 'V\u00e9rifiez les limites',
    fillMandatoryField: 'Pri\u00e8re de remplir le champ obligatoire !',
    reload: 'Recharger',
    saveNew: 'Enregistrer nouveau'
  },
  workinfoslotlist: {
    noOperation: "Pas d'op\u00e9ration",
    missingOperation: 'Op\u00e9ration manquante',
    missing: 'Manquant',
    headerTimeRange: '1. Plage horaire',
    headerWorkInformations: "2. P\u00e9riodes d'informations de travail"
  },
  workselection: {
    searchPlaceholder: 'Rechercher\u2026'
  }
};

// - de translation

ATSORA_LOCALE_CATALOG.de.general = {
  title: 'Atsora Tracking',
  roles: {
    operator: 'Bediener',
    manager: 'Manager',
    maintenance: 'Instandhaltung',
    live: 'Live',
    support: 'Support',
    dev: 'Dev',
    liveadmin: 'Live'
  },
  toolLabels: {
    exp: 'nur abgelaufene',
    in1h: 'in der n\u00e4chsten Stunde ablaufend',
    in2h: 'in den n\u00e4chsten 2 Stunden ablaufend',
    in4h: 'in den n\u00e4chsten 4 Stunden ablaufend',
    in8h: 'in den n\u00e4chsten 8 Stunden ablaufend',
    in12h: 'in den n\u00e4chsten 12 Stunden ablaufend'
  }
};

/*
 * Components translations
 */
ATSORA_LOCALE_COMPONENT_CATALOG.de = {
  homeBtn: 'Startseite',
  changebutton: '\u00c4ndern',
  contactsupport: 'Bitte wenden Sie sich an den Support',
  loadingDots: 'Laden...',
  noDataTooOld: 'k. A.',
  missingconfiguration: 'Konfiguration fehlt',
  errorColon: 'Fehler: ',
  errorTitle: 'Fehler',
  errorWhileSaving: 'Fehler beim Speichern',
  timeoutError: 'Zeit\u00fcberschreitung',
  waitingPath: 'Warte auf Pfad',
  error: {
    emptyRange: 'Leerer Bereich',
    emptyPeriod: 'Leerer Zeitraum',
    invalidMachineId: 'Ung\u00fcltige Maschinen-ID',
    invalidRange: 'Ung\u00fcltiger Bereich',
    missingMachineContext: 'Attribut machine-context fehlt',
    missingMotionContext: 'Attribut motion-context fehlt',
    missingParam: 'Parameter fehlt',
    missingRange: 'Zeitraum fehlt',
    missingWhen: 'Attribut when fehlt',
    noData: 'Keine Daten',
    noDataAvailable: 'Keine Daten verf\u00fcgbar',
    noFlowDefined: 'Es ist kein Ablauf definiert. Bitte den Support kontaktieren',
    noMachineOrGroupToDisplay: 'Keine Maschine oder Gruppe anzuzeigen',
    selectMachine: 'Bitte eine Maschine ausw\u00e4hlen',
    selectMachineGroup: 'Bitte eine Maschine oder eine Maschinengruppe ausw\u00e4hlen',
  },
  checkconfigupdate: {
    configChanged: 'Die Konfiguration auf dem Server hat sich ge\u00e4ndert'
  },
  checkversion: {
    versionChanged: 'Die Version hat sich ge\u00e4ndert'
  },
  checkcurrenttime: {
    syncTime: 'Bitte Datum und Uhrzeit synchronisieren'
  },
  checkserveraccess: {
    errorDatabaseAccess: 'Bitte Datenbankzugriff pr\u00fcfen',
    errorServerAccess: 'Bitte Serverzugriff pr\u00fcfen'
  },
  checkpath: {
    errorServerAccessOrPath: 'Bitte Serverzugriff (oder Pfad) pr\u00fcfen',
    skipWebService: 'Web-Service-Pfad \u00fcberspringen'
  },
  currentcncvalue: {
    noDataTooOld: 'N/V'
  },
  currenticoncncalarm: {
    iconTooltip: ' ' // Never used because specific alarm tooltip
  },
  currenticonnextstop: {
    iconTooltip: 'n\u00e4chster Stopp'
  },
  currenticonunansweredreason: {
    iconTooltip: 'Maschinenstatus nicht klassifiziert'
  },
  currenticonworkinformation: {
    iconTooltip: 'Fertigungsauftrag nicht definiert'
  },
  currenttool: {
    noDataTooOld: 'N/V'
  },
  currentsequence: {
    noDataTooOld: '-', // N/A
  },
  cyclesinperiod: {
    missing: 'Fehlend',
    saveSerialNumber: 'Seriennummer speichern'
  },
  datetimerange: {
    emptyPeriodError: 'Leerer Zeitraum',
    emptyPeriodMessage: 'Warnung! Leerer Zeitraum',
    endAfterMaxError: 'Enddatum/-uhrzeit liegt nach dem maximal zul\u00e4ssigen Datum/Uhrzeit',
    endBeforeMinError: 'Enddatum/-uhrzeit liegt vor dem minimal zul\u00e4ssigen Datum/Uhrzeit',
    endBeforeStartError: 'Enddatum/-uhrzeit liegt vor dem Startdatum/-uhrzeit',
    endNotValidError: 'Enddatum/-uhrzeit ist ung\u00fcltig',
    fromNow: 'Ab jetzt, ohne Ende',
    invalidDatesError: 'Bitte g\u00fcltige Datumsangaben eingeben',
    noEnd: 'Kein Enddatum',
    selectAnd: ' und ',
    selectBetween: 'Zeitraum ausw\u00e4hlen zwischen ',
    selectFrom: 'Zeitraum ausw\u00e4hlen ab ',
    splitPeriod: 'Zeitraum aufteilen',
    selectPeriod: 'Zeitraum ausw\u00e4hlen',
    startAfterMaxError: 'Startdatum/-uhrzeit liegt nach dem maximal zul\u00e4ssigen Datum/Uhrzeit',
    startBeforeMinError: 'Startdatum/-uhrzeit liegt vor dem minimal zul\u00e4ssigen Datum/Uhrzeit',
    startNotValidError: 'Startdatum/-uhrzeit ist ung\u00fcltig'
  },
  detailedcncvaluesat: {
    true: 'wahr',
    false: 'falsch'
  },
  detailedreasonat: {
    seeAllReasons: 'Klicken, um alle Gr\u00fcnde anzuzeigen'
  },
  detailedalarmsat: {
    focused: 'Kritisch',
    unknown: 'Unbekannt',
    ignored: 'Ignoriert'
  },
  detailsViewSubTitles: {
    reason: 'Grund',
    machinemode: 'Maschinenmodus',
    machinestatetemplate: 'Planungsstatus',
    observationstate: 'Geplanter Zustand',
    operationcycle: 'Zyklus',
    productionstate: 'Produktionsstatus',
    shift: 'Schicht',
    cncvalue: 'CNC-Wert',
    cncalarms: 'CNC-Alarme',
    workinfo: 'Fertigungsauftrag',
    sequence: 'Bearbeitungssequenz',
    isofile: 'NC-Programm',
    partgoal: 'Anz. Teile / Ziel'
  },
  groupArray: {
    noMachine: 'Keine Maschine in der Auswahl'
  },
  lastmachinestatus: {
    currentReasonColon: 'Aktueller Grund:',
    pastReasonData: 'Vergangene Gr\u00fcnde',
    pastTooltip: 'Vergangene Gr\u00fcnde einsehen oder \u00e4ndern',
    tooOld: 'Grund ist zu alt'
  },
  lastmachinestatetemplate: {
    scheduledStatus: 'Planungsstatus: '
  },
  lastserialnumber: {
    missing: 'Fehlt',
    noCycle: 'Kein Zyklus',
    currentserialnumber: 'Seriennummer: ',
    pastserialnumber: 'Vergangene Daten',
    currentTooltip: 'Aktuelle Seriennummer \u00e4ndern',
    pastTooltip: 'Vergangene Seriennummern',
    save: 'Seriennummer speichern',
    selectPeriod: 'Zeitraum ausw\u00e4hlen'
  },
  lastworkinformation: {
    noOperation: ' ',
    pastdata: 'Vergangene Daten',
    pastTooltip: ''
  },
  lastworkinformationbar: {
    noOperation: 'Kein Vorgang',
    pastdata: 'Vergangene Daten',
    pastTooltip: ''
  },
  loginchangepassword: {
    invalidPassword: 'Ung\u00fcltiges Passwort',
    newPasswordsMismatch: 'Die neuen Passw\u00f6rter m\u00fcssen \u00fcbereinstimmen !',
    user: 'Benutzer:',
    oldPassword: 'Altes Passwort:',
    newPassword: 'Neues Passwort:',
  },
  loginchangepasswordbutton: {
    changePassword: 'Passwort \u00e4ndern'
  },
  loginconnection: {
    user: 'Benutzer:',
    connectWith: 'Verbinden mit '
  },
  loginpassword: {
    deniedError: 'Ung\u00fcltiger Benutzername oder Passwort',
    noRoleError: 'Keine Rolle f\u00fcr diesen Benutzer definiert. Bitte Konfiguration anpassen',
    user: 'Benutzer:',
    password: 'Passwort:',
    stayConnected: 'Angemeldet bleiben',
    loginButton: 'Anmelden'
  },
  loginpasswordbutton: {
    login: 'Anmelden',
    label: 'Mit Benutzername/Passwort anmelden',
    tooltip: 'Passwort-Anmeldung'
  },
  machinedisplay: {
    invalidMachineGroup: 'Ung\u00fcltige Maschine oder Gruppe'
  },
  machinemodecolorlegend: {
    title: 'Maschinenmodus'
  },
  machinemodecolorlegends: {
    title: 'Maschinenmodus'
  },
  machinemodelegends: {
    title: 'Maschinenmodus'
  },
  machineselection: {
    selectedTitle: 'Ausgew\u00e4hlt',
    clearButton: 'Zur\u00fccksetzen',
    dynamicKey: 'DYNAMISCH',
    errorMissingUnique: 'Bitte eine Maschine ausw\u00e4hlen',
    errorMissing: 'Bitte mindestens eine Maschine ausw\u00e4hlen',
    errorMissingGroup: 'Bitte mindestens eine Gruppe ausw\u00e4hlen',
    errorMissingMachineInGroup: 'Bitte Gruppen ausw\u00e4hlen, die mindestens eine Maschine enthalten',
    groupKey: 'G',
    groupsButton: 'nach Gruppe',
    machineKey: 'M',
    machinesButton: 'nach Maschine',
    noMachineSelection: 'Keine Maschinenauswahl',
    noSelectedMachine: 'Keine Maschine ausgew\u00e4hlt',
    noSelection: 'Keine Auswahl',
    previewMachines: 'Maschinenvorschau',
    searchDots: 'Suchen...',
    selectMachine: 'Maschine ausw\u00e4hlen',
    selectMachines: 'Maschinen ausw\u00e4hlen',
    selectedGroups: 'Ausgew\u00e4hlte Gruppen',
    selectedMachines: 'Ausgew\u00e4hlte Maschinen',
    serverUnreachable: 'Server nicht erreichbar',
    switchToMachineSelection: 'Zur Maschinenauswahl wechseln'
  },
  message: {
    reload: 'Neu laden'
  },
  machinetab: {
    previousMachine: 'Vorherige Maschine',
    nextMachine: 'N\u00e4chste Maschine',
    serverUnreachable: 'Server nicht erreichbar'
  },
  machinetabnav: {
    previousMachine: 'Vorherige Maschine',
    nextMachine: 'N\u00e4chste Maschine'
  },
  milestonesadd: {
    addButton: 'HINZUF\u00dcGEN',
    shortDescriptionColon: 'Kurzbeschreibung: ',
    whenColon: 'Zeitpunkt: '
  },
  milestonesmanager: {
    add: 'Meilenstein hinzuf\u00fcgen',
    day: 'Tag',
    description: 'Beschreibung',
    errorRemove: 'Fehler beim Entfernen eines Eintrags',
    machine: 'Maschine'
  },
  oeegauge: {
    oee: 'OEE',
    ooe: 'OOE',
    teep: 'TEEP'
  },
  performancetarget: {
    target: 'Zielwert'
  },
  periodmanager: {
    today: 'Heute'
  },
  periodtoolbar: {
    dialogTitle: 'Zeitraum einstellen',
    dayBtn: 'Tag',
    shiftBtn: 'Schicht',
    weekBtn: 'Woche',
    monthBtn: 'Monat',
    quarterBtn: 'Quartal',
    semesterBtn: 'Halbjahr',
    yearBtn: 'Jahr',
    emptyPeriodError: 'Leerer Zeitraum',
    endAfterMaxError: 'Enddatum/-uhrzeit liegt nach dem maximal zul\u00e4ssigen Datum/Uhrzeit',
    endBeforeMinError: 'Enddatum/-uhrzeit liegt vor dem minimal zul\u00e4ssigen Datum/Uhrzeit',
    endBeforeStartError: 'Enddatum/-uhrzeit liegt vor dem Startdatum/-uhrzeit',
    endNotValidError: 'Enddatum/-uhrzeit ist ung\u00fcltig',
    startAfterMaxError: 'Startdatum/-uhrzeit liegt nach dem maximal zul\u00e4ssigen Datum/Uhrzeit',
    startBeforeMinError: 'Startdatum/-uhrzeit liegt vor dem minimal zul\u00e4ssigen Datum/Uhrzeit',
    startNotValidError: 'Startdatum/-uhrzeit ist ung\u00fcltig'
  },
  production: {
    actual: 'Ist-Produktion',
    target: 'Soll-Produktion',
    preposition: 'um'
  },
  productionshiftgoal: {
    productionshiftgoal: 'Schichtziel'
  },
  productionstatelegend: {
    title: 'Produktionszustand'
  },
  productionstatelegends: {
    title: 'Produktionsstatus'
  },
  productiontrackergraph: {
    parts: 'Teile'
  },
  productiontrackertable: {
    actual: 'Ist',
    capacity: 'Kapazit\u00e4t',
    cumulative: 'kumulativ',
    hourly: 'st\u00fcndlich',
    partsToMachine: 'zu bearbeitende Teile',
    reserveCapacity: 'Reservekapazit\u00e4t',
    summary: 'Zusammenfassung',
    target: 'Soll',
  },
  productionmachiningstatus: {
    outOfShift: 'Au\u00dferhalb der Schicht',
    shift: 'Schicht',
    notavailable: 'Nicht verf\u00fcgbar'
  },
  progressbar: {
    processingTitle: 'Verarbeitung l\u00e4uft...'
  },
  reasongroups: {
    title: 'Grund',
    textidleDefaultValue: 'Stillstand . Kurzstillstand . Stopp',
    idleTime: 'Stillstandszeit'
  },
  reasonslotlist: {
    idle: 'Stillstand',
    motion: 'In Betrieb',
    allPeriodsClassified: 'Alle Zeitr\u00e4ume sind klassifiziert',
    noPeriod: 'Kein ausw\u00e4hlbarer Zeitraum im angegebenen Bereich',
    sectionTimeRangeTitle: 'Zeitraum ausw\u00e4hlen',
    sectionPeriodTitle: 'Einen oder mehrere Stillstandszeitr\u00e4ume ausw\u00e4hlen',
    sectionReasonTitle: 'Einen Grund auf den/die ausgew\u00e4hlten Zeitraum/Zeitr\u00e4ume anwenden',
    optionIdentified: 'Klassifizierte Stillstandszeitr\u00e4ume anzeigen',
    optionRunning: 'Aktive Zeitr\u00e4ume anzeigen',
  },
  unansweredreasonnumber: {
    dataToClassified: 'Stillstand zu klassifizieren',
    dataToClassifiedPlural: 'Stillst\u00e4nde zu klassifizieren',
    pastReasonData: 'Vergangene Gr\u00fcnde',
    pastTooltip: 'Vergangene Gr\u00fcnde einsehen oder \u00e4ndern',
  },
  unansweredreasonslotlist: {
    idle: 'Stillstand',
    motion: 'In Betrieb',
    noPeriod: 'Kein ausw\u00e4hlbarer Zeitraum im angegebenen Bereich',
    allReasons: 'Alle Gr\u00fcnde',
    defineReason: 'Grund festlegen',
    sectionTimeRangeTitle: 'Zeitraum ausw\u00e4hlen',
    sectionPeriodTitle: 'Einen oder mehrere Stillstandszeitr\u00e4ume ausw\u00e4hlen',
    sectionReasonTitle: 'Einen Grund auf den/die ausgew\u00e4hlten Zeitraum/Zeitr\u00e4ume anwenden',
    optionIdentified: 'Klassifizierte Stillstandszeitr\u00e4ume anzeigen',
    optionRunning: 'Aktive Zeitr\u00e4ume anzeigen',
    advanced: 'Erweitert',
    seeAllReasons: 'Alle Gr\u00fcnde anzeigen',
  },
  classifiedreasonslotlist: {
    idle: 'Stillstand',
    motion: 'In Betrieb',
    noPeriod: 'Kein ausw\u00e4hlbarer Zeitraum im angegebenen Bereich',
    allPeriodsClassified: 'Alle Stillstandszeitr\u00e4ume sind klassifiziert',
    defineReason: 'Grund festlegen',
    advanced: 'Erweitert',
    seeUnansweredOnly: 'Nur nicht klassifizierte',
    seeAllReasons: 'Alle Gr\u00fcnde anzeigen',
  },
  reportdatetime: {
    typeExplicit: 'Von... bis...',
    typeSince: 'Seit...',
    typePast: 'Vergangenheit',
    typeCurrent: 'Aktuell',
    unitHours: 'Stunde(n)',
    unitShifts: 'Schicht(en)',
    unitDays: 'Tag(e)',
    unitWeeks: 'Woche(n)',
    unitMonths: 'Monat(e)',
    unitQuarters: 'Quartal(e)',
    unitYears: 'Jahr(e)',
    current1Hour: '1 Stunde',
    current1Shift: '1 Schicht',
    currentToday: 'heute',
    currentTodayYesterday: 'heute + gestern',
    current1Week: '1 Woche',
    current2Weeks: '2 Wochen',
    current1Month: '1 Monat',
    current1Quarter: '1 Quartal',
    current1Year: '1 Jahr',
    invalidGroupDisplayForm: 'Ung\u00fcltiges Attribut groupDisplayForm',
    invalidGroupName: 'Ung\u00fcltiger Gruppenname',
    invalidDataType: 'Ung\u00fcltiger Datentyp',
  },
  runninglegends: {
    title: 'Aktivit\u00e4tsstatus',
    textidle: 'Stillstand . Kurzstillstand . Stopp',
    textrunning: 'In Betrieb'
  },
  savemachinestatetemplate: {
    changeMachineStateButton: 'Geplanten Zustand \u00e4ndern',
    changeMachineStateTitle: 'Geplanten Zustand \u00e4ndern',
    switch: 'Wechseln zu '
  },
  savereason: {
    applicableReasons: 'Anwendbare Gr\u00fcnde',
    apply: 'Anwenden',
    applyWithComment: 'Anwenden mit Kommentar',
    comment: 'Kommentar',
    currentReasonColon: 'Aktueller Grund: ',
    errorNoDetails: 'Bitte einen Kommentar hinzuf\u00fcgen',
    machineColon: 'Maschine: ',
    modesColon: 'Modi: ',
    multiple: 'mehrere',
    noPeriod: 'Kein Zeitraum',
    noSelectedPeriod: 'Kein Zeitraum ausgew\u00e4hlt',
    nSelectedPeriods: 'ausgew\u00e4hlte Zeitr\u00e4ume',
    periodColon: 'Zeitraum: ',
    periods: 'Zeitr\u00e4ume',
    reasonColon: 'Grund: ',
    reasonDetailsTitle: 'Grunddetails',
    resetReasonButton: 'Zur\u00fccksetzen',
    saveReasonTitle: 'Grund festlegen',
    selectedPeriodsColon: 'Ausgew\u00e4hlter/Ausgew\u00e4hlte Zeitraum/Zeitr\u00e4ume: ',
    split: 'Aufteilen',
    withComment: 'mit Kommentar'
  },
  savescrapreason: {
    submitbutton: 'Best\u00e4tigen',
    detailsbutton: 'Mit Details',
    machineColon: 'Maschine: ',
    reasonColon: 'Grund: ',
    scrapreasons: 'Ausschussklassifizierung',
    reasonDetailsTitle: 'Grunddetails',
    errorNoDetails: 'Bitte einen Kommentar hinzuf\u00fcgen',
    validparts: 'Gutteile',
    noreason: 'F\u00fcr diese Maschine ist kein Ausschussgrund konfiguriert'
  },
  scrapclassification: {
    title: 'Ausschuss melden',
    partcount: 'Teileanzahl: ',
    scrapcount: 'Ausschussanzahl: ',
    unproducedcount: 'Nicht produzierte Teile: ',
    setupcount: 'Einrichtteile: ',
    noOperation: 'Kein Vorgang',
  },
  scrapstatus: {
    shiftscrap: 'Schichtausschuss',
    dayscrap: 'Tagesausschuss',
    scrapDeclaration: 'Ausschuss melden'
  },
  saveserialnumber: {
    serialNumberPlaceholder: 'Seriennummer...'
  },
  sequencebar: {
    sequence: 'Sequenz '
  },
  setupmachine: {
    noOperation: 'Kein Vorgang',
    setupsince: 'R\u00fcsten seit: '
  },
  stopclassification: {
    title: 'Ungeplante Stillst\u00e4nde',
    options: 'Erweiterte Optionen',
    reasonDetailsTitle: 'Grunddetails',
  },
  reasoncommentdialog: {
    machineColon: 'Maschine: ',
    periodColon: 'Zeitraum: ',
    reasonColon: 'Grund: ',
  },
  taskslist: {
    Late: '\u00dcberf\u00e4llig',
    lateTextAfter: 'her',
    lateTextBefore: 'vor',
    Todo: 'Ausstehend',
    todoTextAfter: 'verbleibend',
    todoTextBefore: 'noch',
    Upcoming: 'Bevorstehend',
    upcomingTextAfter: '',
    upcomingTextBefore: 'in',
    type: {
      ITaskTemplateMaintenance: 'Wartung',
      ITaskTemplateQuality: 'Qualit\u00e4t',
      ITaskTemplateDocAck: 'Dokumentation',
      ITaskTemplateShiftChangeAck: 'Schichtbeginn',
      ITaskTemplateShiftChangeMessage: 'Schichtende'
    }
  },
  task: {
    Late: '\u00dcberf\u00e4llig',
    Todo: 'Ausstehend',
    Upcoming: 'Bevorstehend',
  },
  toollifemachine: {
    noOperation: 'Kein Vorgang'
  },
  tr: {
    invalidKey: 'Ung\u00fcltiger Schl\u00fcssel',
  },
  saveworkinfo: {
    WorkInfoTitle: 'Fertigungsauftrag / Arbeitsgang'
  },
  rotationprogress: {
    page: 'Seite'
  },
  partproductionstatuspie: {
    noProductionInformation: 'Keine Produktionsinformationen f\u00fcr diese Maschine / Gruppe'
  },
  validatetoken: {
    noRoleDefined: 'F\u00fcr diese Anmeldung ist keine Rolle definiert. Bitte die Konfiguration \u00e4ndern.'
  },
  workexplorer: {
    checkLimits: 'Grenzwerte pr\u00fcfen',
    fillMandatoryField: 'Bitte das Pflichtfeld ausf\u00fcllen !',
    reload: 'Neu laden',
    saveNew: 'Neu speichern'
  },
  workinfoslotlist: {
    noOperation: 'Kein Vorgang',
    missingOperation: 'Vorgang fehlt',
    missing: 'Fehlt',
    headerTimeRange: '1. Zeitraum',
    headerWorkInformations: '2. Zeitr\u00e4ume der Arbeitsinformationen'
  },
  workselection: {
    searchPlaceholder: 'Suche\u2026'
  }
};

// - ja translation

ATSORA_LOCALE_CATALOG.ja.general = {
  title: 'Atsora Tracking',
  roles: {
    operator: '\u30aa\u30da\u30ec\u30fc\u30bf\u30fc',
    manager: '\u30de\u30cd\u30fc\u30b8\u30e3\u30fc',
    maintenance: '\u4fdd\u5168',
    live: '\u30e9\u30a4\u30d6',
    support: '\u30b5\u30dd\u30fc\u30c8',
    dev: '\u958b\u767a',
    liveadmin: '\u30e9\u30a4\u30d6'
  },
  toolLabels: {
    exp: '\u671f\u9650\u5207\u308c\u306e\u307f',
    in1h: '1\u6642\u9593\u4ee5\u5185\u306b\u671f\u9650\u5207\u308c',
    in2h: '2\u6642\u9593\u4ee5\u5185\u306b\u671f\u9650\u5207\u308c',
    in4h: '4\u6642\u9593\u4ee5\u5185\u306b\u671f\u9650\u5207\u308c',
    in8h: '8\u6642\u9593\u4ee5\u5185\u306b\u671f\u9650\u5207\u308c',
    in12h: '12\u6642\u9593\u4ee5\u5185\u306b\u671f\u9650\u5207\u308c'
  }
};

/*
 * Components translations
 */
ATSORA_LOCALE_COMPONENT_CATALOG.ja = {
  homeBtn: '\u30db\u30fc\u30e0',
  changebutton: '\u5909\u66f4',
  contactsupport: '\u30b5\u30dd\u30fc\u30c8\u306b\u304a\u554f\u3044\u5408\u308f\u305b\u304f\u3060\u3055\u3044',
  loadingDots: '\u8aad\u307f\u8fbc\u307f\u4e2d\u2026',
  noDataTooOld: 'N/A',
  missingconfiguration: '\u8a2d\u5b9a\u304c\u3042\u308a\u307e\u305b\u3093',
  errorColon: '\u30a8\u30e9\u30fc\uff1a',
  errorTitle: '\u30a8\u30e9\u30fc',
  errorWhileSaving: '\u4fdd\u5b58\u4e2d\u306b\u30a8\u30e9\u30fc\u304c\u767a\u751f\u3057\u307e\u3057\u305f',
  timeoutError: '\u30bf\u30a4\u30e0\u30a2\u30a6\u30c8',
  waitingPath: '\u30d1\u30b9\u3092\u5f85\u6a5f\u4e2d',
  error: {
    emptyRange: '\u7bc4\u56f2\u304c\u7a7a\u3067\u3059',
    emptyPeriod: '\u671f\u9593\u304c\u7a7a\u3067\u3059',
    invalidMachineId: '\u7121\u52b9\u306a machine-id',
    invalidRange: '\u7121\u52b9\u306a\u7bc4\u56f2',
    missingMachineContext: '\u8a2d\u5099\u30b3\u30f3\u30c6\u30ad\u30b9\u30c8\u304c\u3042\u308a\u307e\u305b\u3093',
    missingMotionContext: '\u7a3c\u50cd\u30b3\u30f3\u30c6\u30ad\u30b9\u30c8\u304c\u3042\u308a\u307e\u305b\u3093',
    missingParam: '\u30d1\u30e9\u30e1\u30fc\u30bf\u30fc\u304c\u3042\u308a\u307e\u305b\u3093',
    missingRange: '\u7bc4\u56f2\u304c\u3042\u308a\u307e\u305b\u3093',
    missingWhen: '\u65e5\u6642\u304c\u3042\u308a\u307e\u305b\u3093',
    noData: '\u30c7\u30fc\u30bf\u306a\u3057',
    noDataAvailable: '\u5229\u7528\u53ef\u80fd\u306a\u30c7\u30fc\u30bf\u304c\u3042\u308a\u307e\u305b\u3093',
    noFlowDefined: '\u30d5\u30ed\u30fc\u304c\u5b9a\u7fa9\u3055\u308c\u3066\u3044\u307e\u305b\u3093\u3002\u30b5\u30dd\u30fc\u30c8\u306b\u304a\u554f\u3044\u5408\u308f\u305b\u304f\u3060\u3055\u3044',
    noMachineOrGroupToDisplay: '\u8868\u793a\u3059\u308b\u8a2d\u5099\u307e\u305f\u306f\u30b0\u30eb\u30fc\u30d7\u304c\u3042\u308a\u307e\u305b\u3093',
    selectMachine: '\u8a2d\u5099\u3092\u9078\u629e\u3057\u3066\u304f\u3060\u3055\u3044',
    selectMachineGroup: '\u8a2d\u5099\u307e\u305f\u306f\u8a2d\u5099\u30b0\u30eb\u30fc\u30d7\u3092\u9078\u629e\u3057\u3066\u304f\u3060\u3055\u3044',
  },
  checkconfigupdate: {
    configChanged: '\u30b5\u30fc\u30d0\u30fc\u306e\u8a2d\u5b9a\u304c\u5909\u66f4\u3055\u308c\u307e\u3057\u305f'
  },
  checkversion: {
    versionChanged: '\u30d0\u30fc\u30b8\u30e7\u30f3\u304c\u5909\u66f4\u3055\u308c\u307e\u3057\u305f'
  },
  checkcurrenttime: {
    syncTime: '\u65e5\u4ed8\u3068\u6642\u523b\u3092\u540c\u671f\u3057\u3066\u304f\u3060\u3055\u3044'
  },
  checkserveraccess: {
    errorDatabaseAccess: '\u30c7\u30fc\u30bf\u30d9\u30fc\u30b9\u3078\u306e\u30a2\u30af\u30bb\u30b9\u3092\u78ba\u8a8d\u3057\u3066\u304f\u3060\u3055\u3044',
    errorServerAccess: '\u30b5\u30fc\u30d0\u30fc\u3078\u306e\u30a2\u30af\u30bb\u30b9\u3092\u78ba\u8a8d\u3057\u3066\u304f\u3060\u3055\u3044'
  },
  checkpath: {
    errorServerAccessOrPath: '\u30b5\u30fc\u30d0\u30fc\u3078\u306e\u30a2\u30af\u30bb\u30b9\uff08\u307e\u305f\u306f\u30d1\u30b9\uff09\u3092\u78ba\u8a8d\u3057\u3066\u304f\u3060\u3055\u3044',
    skipWebService: 'Web \u30b5\u30fc\u30d3\u30b9\u306e\u30d1\u30b9\u3092\u30b9\u30ad\u30c3\u30d7'
  },
  currentcncvalue: {
    noDataTooOld: 'N/A'
  },
  currenticoncncalarm: {
    iconTooltip: ' ' // Never used because specific alarm tooltip
  },
  currenticonnextstop: {
    iconTooltip: '\u6b21\u306e\u505c\u6b62'
  },
  currenticonunansweredreason: {
    iconTooltip: '\u672a\u56de\u7b54\u306e\u8a2d\u5099\u72b6\u614b'
  },
  currenticonworkinformation: {
    iconTooltip: '\u30b8\u30e7\u30d6\u307e\u305f\u306f\u5de5\u7a0b\u304c\u672a\u5b9a\u7fa9'
  },
  currenttool: {
    noDataTooOld: 'N/A'
  },
  currentsequence: {
    noDataTooOld: '-', // N/A'
  },
  cyclesinperiod: {
    missing: '\u306a\u3057',
    saveSerialNumber: '\u30b7\u30ea\u30a2\u30eb\u756a\u53f7\u3092\u4fdd\u5b58'
  },
  datetimerange: {
    emptyPeriodError: '\u671f\u9593\u304c\u7a7a\u3067\u3059',
    emptyPeriodMessage: '\u8b66\u544a\uff1a\u671f\u9593\u304c\u7a7a\u3067\u3059',
    endAfterMaxError: '\u7d42\u4e86\u65e5\u6642\u304c\u8a31\u5bb9\u3055\u308c\u308b\u6700\u5927\u65e5\u6642\u3088\u308a\u5f8c\u3067\u3059',
    endBeforeMinError: '\u7d42\u4e86\u65e5\u6642\u304c\u8a31\u5bb9\u3055\u308c\u308b\u6700\u5c0f\u65e5\u6642\u3088\u308a\u524d\u3067\u3059',
    endBeforeStartError: '\u7d42\u4e86\u65e5\u6642\u304c\u958b\u59cb\u65e5\u6642\u3088\u308a\u524d\u3067\u3059',
    endNotValidError: '\u7d42\u4e86\u65e5\u6642\u304c\u7121\u52b9\u3067\u3059',
    fromNow: '\u73fe\u5728\u304b\u3089\u7d42\u4e86\u306a\u3057',
    invalidDatesError: '\u6709\u52b9\u306a\u65e5\u4ed8\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044',
    noEnd: '\u7d42\u4e86\u65e5\u306a\u3057',
    selectAnd: ' \u304b\u3089 ',
    selectBetween: '\u671f\u9593\u3092\u9078\u629e\uff1a',
    selectFrom: '\u671f\u9593\u3092\u9078\u629e\uff1a',
    splitPeriod: '\u671f\u9593\u3092\u5206\u5272',
    selectPeriod: '\u671f\u9593\u3092\u9078\u629e',
    startAfterMaxError: '\u958b\u59cb\u65e5\u6642\u304c\u8a31\u5bb9\u3055\u308c\u308b\u6700\u5927\u65e5\u6642\u3088\u308a\u5f8c\u3067\u3059',
    startBeforeMinError: '\u958b\u59cb\u65e5\u6642\u304c\u8a31\u5bb9\u3055\u308c\u308b\u6700\u5c0f\u65e5\u6642\u3088\u308a\u524d\u3067\u3059',
    startNotValidError: '\u958b\u59cb\u65e5\u6642\u304c\u7121\u52b9\u3067\u3059'
  },
  detailedcncvaluesat: {
    true: '\u771f',
    false: '\u507d'
  },
  detailedreasonat: {
    seeAllReasons: '\u30af\u30ea\u30c3\u30af\u3057\u3066\u3059\u3079\u3066\u306e\u7406\u7531\u3092\u8868\u793a'
  },
  detailedalarmsat: {
    focused: '\u6ce8\u76ee',
    unknown: '\u4e0d\u660e',
    ignored: '\u7121\u8996'
  },
  detailsViewSubTitles: {
    reason: '\u7406\u7531',
    machinemode: '\u8a2d\u5099\u30e2\u30fc\u30c9',
    machinestatetemplate: '\u4e88\u5b9a\u30b9\u30c6\u30fc\u30bf\u30b9',
    observationstate: '\u8a08\u753b\u72b6\u614b',
    operationcycle: '\u30b5\u30a4\u30af\u30eb',
    productionstate: '\u751f\u7523\u72b6\u614b',
    shift: '\u30b7\u30d5\u30c8',
    cncvalue: 'CNC \u5024',
    cncalarms: 'CNC \u30a2\u30e9\u30fc\u30e0',
    workinfo: '\u30b8\u30e7\u30d6',
    sequence: '\u52a0\u5de5\u30b7\u30fc\u30b1\u30f3\u30b9',
    isofile: 'NC \u30d7\u30ed\u30b0\u30e9\u30e0',
    partgoal: '\u500b\u6570'
  },
  groupArray: {
    noMachine: '\u9078\u629e\u306b\u8a2d\u5099\u304c\u3042\u308a\u307e\u305b\u3093'
  },
  lastmachinestatus: {
    currentReasonColon: '\u73fe\u5728\u306e\u7406\u7531\uff1a',
    pastReasonData: '\u904e\u53bb\u306e\u7406\u7531\u306e\u8a73\u7d30',
    pastTooltip: '\u904e\u53bb\u306e\u7406\u7531\u306e\u8a73\u7d30\u3092\u8868\u793a\u307e\u305f\u306f\u5909\u66f4',
    tooOld: '\u7406\u7531\u304c\u53e4\u3059\u304e\u307e\u3059'
  },
  lastmachinestatetemplate: {
    scheduledStatus: '\u4e88\u5b9a\u30b9\u30c6\u30fc\u30bf\u30b9\uff1a'
  },
  lastserialnumber: {
    missing: '\u306a\u3057',
    noCycle: '\u30b5\u30a4\u30af\u30eb\u306a\u3057',
    currentserialnumber: '\u30b7\u30ea\u30a2\u30eb\u756a\u53f7\uff1a',
    pastserialnumber: '\u904e\u53bb\u306e\u30c7\u30fc\u30bf',
    currentTooltip: '\u73fe\u5728\u306e\u30b7\u30ea\u30a2\u30eb\u756a\u53f7\u3092\u5909\u66f4',
    pastTooltip: '\u904e\u53bb\u306e\u30b7\u30ea\u30a2\u30eb\u756a\u53f7',
    save: '\u30b7\u30ea\u30a2\u30eb\u756a\u53f7\u3092\u4fdd\u5b58',
    selectPeriod: '\u671f\u9593\u3092\u9078\u629e'
  },
  lastworkinformation: {
    noOperation: ' ',
    pastdata: '\u904e\u53bb\u306e\u30c7\u30fc\u30bf',
    pastTooltip: ''
  },
  lastworkinformationbar: {
    noOperation: '\u5de5\u7a0b\u306a\u3057',
    pastdata: '\u904e\u53bb\u306e\u30c7\u30fc\u30bf',
    pastTooltip: ''
  },
  loginchangepassword: {
    invalidPassword: '\u7121\u52b9\u306a\u30d1\u30b9\u30ef\u30fc\u30c9',
    newPasswordsMismatch: '\u65b0\u3057\u3044\u30d1\u30b9\u30ef\u30fc\u30c9\u304c\u4e00\u81f4\u3057\u307e\u305b\u3093',
    user: '\u30e6\u30fc\u30b6\u30fc\uff1a',
    oldPassword: '\u73fe\u5728\u306e\u30d1\u30b9\u30ef\u30fc\u30c9\uff1a',
    newPassword: '\u65b0\u3057\u3044\u30d1\u30b9\u30ef\u30fc\u30c9\uff1a',
  },
  loginchangepasswordbutton: {
    changePassword: '\u30d1\u30b9\u30ef\u30fc\u30c9\u3092\u5909\u66f4'
  },
  loginconnection: {
    user: '\u30e6\u30fc\u30b6\u30fc\uff1a',
    connectWith: '\u63a5\u7d9a\u65b9\u6cd5\uff1a'
  },
  loginpassword: {
    deniedError: '\u30e6\u30fc\u30b6\u30fc\u540d\u307e\u305f\u306f\u30d1\u30b9\u30ef\u30fc\u30c9\u304c\u7121\u52b9\u3067\u3059',
    noRoleError: '\u3053\u306e\u30ed\u30b0\u30a4\u30f3\u306b\u306f\u30ed\u30fc\u30eb\u304c\u5b9a\u7fa9\u3055\u308c\u3066\u3044\u307e\u305b\u3093\u3002\u8a2d\u5b9a\u3092\u5909\u66f4\u3057\u3066\u304f\u3060\u3055\u3044',
    user: '\u30e6\u30fc\u30b6\u30fc\uff1a',
    password: '\u30d1\u30b9\u30ef\u30fc\u30c9\uff1a',
    stayConnected: '\u30ed\u30b0\u30a4\u30f3\u3057\u305f\u307e\u307e\u306b\u3059\u308b',
    loginButton: '\u30ed\u30b0\u30a4\u30f3'
  },
  loginpasswordbutton: {
    login: '\u30ed\u30b0\u30a4\u30f3',
    label: '\u30e6\u30fc\u30b6\u30fc\uff0f\u30d1\u30b9\u30ef\u30fc\u30c9\u3067\u30ed\u30b0\u30a4\u30f3',
    tooltip: '\u30d1\u30b9\u30ef\u30fc\u30c9\u3067\u30ed\u30b0\u30a4\u30f3'
  },
  machinedisplay: {
    invalidMachineGroup: '\u7121\u52b9\u306a\u8a2d\u5099\u307e\u305f\u306f\u30b0\u30eb\u30fc\u30d7'
  },
  machinemodecolorlegend: {
    title: '\u8a2d\u5099\u30e2\u30fc\u30c9'
  },
  machinemodecolorlegends: {
    title: '\u8a2d\u5099\u30e2\u30fc\u30c9'
  },
  machinemodelegends: {
    title: '\u8a2d\u5099\u30e2\u30fc\u30c9'
  },
  machineselection: {
    selectedTitle: '\u9078\u629e\u6e08\u307f',
    clearButton: '\u30af\u30ea\u30a2',
    dynamicKey: '\u52d5\u7684',
    errorMissingUnique: '\u8a2d\u5099\u30921\u53f0\u9078\u629e\u3057\u3066\u304f\u3060\u3055\u3044',
    errorMissing: '\u8a2d\u5099\u30921\u53f0\u4ee5\u4e0a\u9078\u629e\u3057\u3066\u304f\u3060\u3055\u3044',
    errorMissingGroup: '\u30b0\u30eb\u30fc\u30d7\u30921\u3064\u4ee5\u4e0a\u9078\u629e\u3057\u3066\u304f\u3060\u3055\u3044',
    errorMissingMachineInGroup: '\u8a2d\u5099\u30921\u53f0\u4ee5\u4e0a\u542b\u3080\u30b0\u30eb\u30fc\u30d7\u3092\u9078\u629e\u3057\u3066\u304f\u3060\u3055\u3044',
    groupKey: 'G',
    groupsButton: '\u30b0\u30eb\u30fc\u30d7\u5225',
    machineKey: 'M',
    machinesButton: '\u8a2d\u5099\u5225',
    noMachineSelection: '\u8a2d\u5099\u304c\u9078\u629e\u3055\u308c\u3066\u3044\u307e\u305b\u3093',
    noSelectedMachine: '\u9078\u629e\u3055\u308c\u305f\u8a2d\u5099\u304c\u3042\u308a\u307e\u305b\u3093',
    noSelection: '\u9078\u629e\u306a\u3057',
    previewMachines: '\u8a2d\u5099\u3092\u30d7\u30ec\u30d3\u30e5\u30fc',
    searchDots: '\u691c\u7d22\u2026',
    selectMachine: '\u8a2d\u5099\u3092\u9078\u629e',
    selectMachines: '\u8a2d\u5099\u3092\u9078\u629e',
    selectedGroups: '\u9078\u629e\u3057\u305f\u30b0\u30eb\u30fc\u30d7',
    selectedMachines: '\u9078\u629e\u3057\u305f\u8a2d\u5099',
    serverUnreachable: '\u30b5\u30fc\u30d0\u30fc\u306b\u63a5\u7d9a\u3067\u304d\u307e\u305b\u3093',
    switchToMachineSelection: '\u8a2d\u5099\u9078\u629e\u306b\u5207\u308a\u66ff\u3048'
  },
  message: {
    reload: '\u518d\u8aad\u307f\u8fbc\u307f'
  },
  machinetab: {
    previousMachine: '\u524d\u306e\u8a2d\u5099',
    nextMachine: '\u6b21\u306e\u8a2d\u5099',
    serverUnreachable: '\u30b5\u30fc\u30d0\u30fc\u306b\u63a5\u7d9a\u3067\u304d\u307e\u305b\u3093'
  },
  machinetabnav: {
    previousMachine: '\u524d\u306e\u8a2d\u5099',
    nextMachine: '\u6b21\u306e\u8a2d\u5099'
  },
  milestonesadd: {
    addButton: '\u8ffd\u52a0',
    shortDescriptionColon: '\u6982\u8981\uff1a',
    whenColon: '\u65e5\u6642\uff1a'
  },
  milestonesmanager: {
    add: '\u30de\u30a4\u30eb\u30b9\u30c8\u30fc\u30f3\u3092\u8ffd\u52a0',
    day: '\u65e5',
    description: '\u8aac\u660e',
    errorRemove: '\u9805\u76ee\u306e\u524a\u9664\u4e2d\u306b\u30a8\u30e9\u30fc\u304c\u767a\u751f\u3057\u307e\u3057\u305f',
    machine: '\u8a2d\u5099'
  },
  oeegauge: {
    oee: 'OEE',
    ooe: 'OOE',
    teep: 'TEEP'
  },
  performancetarget: {
    target: '\u76ee\u6a19'
  },
  periodmanager: {
    today: '\u4eca\u65e5'
  },
  periodtoolbar: {
    dialogTitle: '\u65e5\u6642\u7bc4\u56f2\u306e\u8a2d\u5b9a',
    dayBtn: '\u65e5',
    shiftBtn: '\u30b7\u30d5\u30c8',
    weekBtn: '\u9031',
    monthBtn: '\u6708',
    quarterBtn: '\u56db\u534a\u671f',
    semesterBtn: '\u534a\u671f',
    yearBtn: '\u5e74',
    emptyPeriodError: '\u671f\u9593\u304c\u7a7a\u3067\u3059',
    endAfterMaxError: '\u7d42\u4e86\u65e5\u6642\u304c\u8a31\u5bb9\u3055\u308c\u308b\u6700\u5927\u65e5\u6642\u3088\u308a\u5f8c\u3067\u3059',
    endBeforeMinError: '\u7d42\u4e86\u65e5\u6642\u304c\u8a31\u5bb9\u3055\u308c\u308b\u6700\u5c0f\u65e5\u6642\u3088\u308a\u524d\u3067\u3059',
    endBeforeStartError: '\u7d42\u4e86\u65e5\u6642\u304c\u958b\u59cb\u65e5\u6642\u3088\u308a\u524d\u3067\u3059',
    endNotValidError: '\u7d42\u4e86\u65e5\u6642\u304c\u7121\u52b9\u3067\u3059',
    startAfterMaxError: '\u958b\u59cb\u65e5\u6642\u304c\u8a31\u5bb9\u3055\u308c\u308b\u6700\u5927\u65e5\u6642\u3088\u308a\u5f8c\u3067\u3059',
    startBeforeMinError: '\u958b\u59cb\u65e5\u6642\u304c\u8a31\u5bb9\u3055\u308c\u308b\u6700\u5c0f\u65e5\u6642\u3088\u308a\u524d\u3067\u3059',
    startNotValidError: '\u958b\u59cb\u65e5\u6642\u304c\u7121\u52b9\u3067\u3059'
  },
  production: {
    actual: '\u5b9f\u7e3e',
    target: '\u76ee\u6a19',
    preposition: '\u6642\u523b'
  },
  productionshiftgoal: {
    productionshiftgoal: '\u30b7\u30d5\u30c8\u751f\u7523\u76ee\u6a19'
  },
  productionstatelegend: {
    title: '\u751f\u7523\u72b6\u614b'
  },
  productionstatelegends: {
    title: '\u751f\u7523\u72b6\u614b'
  },
  productiontrackergraph: {
    parts: '\u500b'
  },
  productiontrackertable: {
    actual: '\u5b9f\u7e3e',
    capacity: '\u80fd\u529b',
    cumulative: '\u7d2f\u8a08',
    hourly: '\u6642\u9593\u5225',
    partsToMachine: '\u52a0\u5de5\u4e88\u5b9a\u6570',
    reserveCapacity: '\u4f59\u529b',
    summary: '\u96c6\u8a08',
    target: '\u76ee\u6a19',

  },
  productionmachiningstatus: {
    outOfShift: '\u30b7\u30d5\u30c8\u5916',
    shift: '\u30b7\u30d5\u30c8',
    notavailable: '\u5229\u7528\u4e0d\u53ef'
  },
  progressbar: {
    processingTitle: '\u51e6\u7406\u4e2d\u2026'
  },
  reasongroups: {
    title: '\u7406\u7531',
    textidleDefaultValue: '\u30a2\u30a4\u30c9\u30eb\u30fb\u77ed\u6642\u9593\u505c\u6b62\u30fb\u505c\u6b62',
    idleTime: '\u30a2\u30a4\u30c9\u30eb\u6642\u9593'
  },
  reasonslotlist: {
    idle: '\u30a2\u30a4\u30c9\u30eb',
    motion: '\u7a3c\u50cd',
    allPeriodsClassified: '\u3059\u3079\u3066\u306e\u671f\u9593\u304c\u5206\u985e\u6e08\u307f\u3067\u3059',
    noPeriod: '\u6307\u5b9a\u7bc4\u56f2\u306b\u9078\u629e\u53ef\u80fd\u306a\u671f\u9593\u304c\u3042\u308a\u307e\u305b\u3093',
    sectionTimeRangeTitle: '\u6642\u9593\u7bc4\u56f2\u3092\u9078\u629e',
    sectionPeriodTitle: '\u30a2\u30a4\u30c9\u30eb\u671f\u9593\u30921\u3064\u4ee5\u4e0a\u9078\u629e',
    sectionReasonTitle: '\u9078\u629e\u3057\u305f\u671f\u9593\u306b\u7406\u7531\u3092\u9069\u7528',
    optionIdentified: '\u7279\u5b9a\u6e08\u307f\u306e\u30a2\u30a4\u30c9\u30eb\u671f\u9593\u3092\u8868\u793a',
    optionRunning: '\u7a3c\u50cd\u671f\u9593\u3092\u8868\u793a',
  },
  unansweredreasonnumber: {
    dataToClassified: '\u4ef6\u306e\u672a\u5206\u985e\u306e\u505c\u6b62',
    dataToClassifiedPlural: '\u4ef6\u306e\u672a\u5206\u985e\u306e\u505c\u6b62',
    pastReasonData: '\u904e\u53bb\u306e\u7406\u7531\u306e\u8a73\u7d30',
    pastTooltip: '\u904e\u53bb\u306e\u7406\u7531\u306e\u8a73\u7d30\u3092\u8868\u793a\u307e\u305f\u306f\u5909\u66f4',
  },
  unansweredreasonslotlist: {
    idle: '\u30a2\u30a4\u30c9\u30eb',
    motion: '\u7a3c\u50cd',
    noPeriod: '\u6307\u5b9a\u7bc4\u56f2\u306b\u9078\u629e\u53ef\u80fd\u306a\u671f\u9593\u304c\u3042\u308a\u307e\u305b\u3093',
    allReasons: '\u3059\u3079\u3066\u306e\u7406\u7531',
    defineReason: '\u7406\u7531\u3092\u8a2d\u5b9a',
    sectionTimeRangeTitle: '\u6642\u9593\u7bc4\u56f2\u3092\u9078\u629e',
    sectionPeriodTitle: '\u30a2\u30a4\u30c9\u30eb\u671f\u9593\u30921\u3064\u4ee5\u4e0a\u9078\u629e',
    sectionReasonTitle: '\u9078\u629e\u3057\u305f\u671f\u9593\u306b\u7406\u7531\u3092\u9069\u7528',
    optionIdentified: '\u7279\u5b9a\u6e08\u307f\u306e\u30a2\u30a4\u30c9\u30eb\u671f\u9593\u3092\u8868\u793a',
    optionRunning: '\u7a3c\u50cd\u671f\u9593\u3092\u8868\u793a',
    advanced: '\u8a73\u7d30',
    seeAllReasons: '\u3059\u3079\u3066\u306e\u7406\u7531\u3092\u8868\u793a',
  },
  classifiedreasonslotlist: {
    idle: '\u30a2\u30a4\u30c9\u30eb',
    motion: '\u7a3c\u50cd',
    noPeriod: '\u6307\u5b9a\u7bc4\u56f2\u306b\u9078\u629e\u53ef\u80fd\u306a\u671f\u9593\u304c\u3042\u308a\u307e\u305b\u3093',
    allPeriodsClassified: '\u3059\u3079\u3066\u306e\u505c\u6b62\u671f\u9593\u304c\u5206\u985e\u6e08\u307f\u3067\u3059',
    defineReason: '\u7406\u7531\u3092\u8a2d\u5b9a',
    advanced: '\u8a73\u7d30',
    seeUnansweredOnly: '\u672a\u56de\u7b54\u306e\u307f',
  },
  reportdatetime: {
    typeExplicit: '\u671f\u9593\u6307\u5b9a',
    typeSince: '\u958b\u59cb\u65e5\u6642\u304b\u3089',
    typePast: '\u904e\u53bb',
    typeCurrent: '\u73fe\u5728',
    unitHours: '\u6642\u9593',
    unitShifts: '\u30b7\u30d5\u30c8',
    unitDays: '\u65e5',
    unitWeeks: '\u9031',
    unitMonths: '\u304b\u6708',
    unitQuarters: '\u56db\u534a\u671f',
    unitYears: '\u5e74',
    current1Hour: '1\u6642\u9593',
    current1Shift: '1\u30b7\u30d5\u30c8',
    currentToday: '\u4eca\u65e5',
    currentTodayYesterday: '\u4eca\u65e5\uff0b\u6628\u65e5',
    current1Week: '1\u9031\u9593',
    current2Weeks: '2\u9031\u9593',
    current1Month: '1\u304b\u6708',
    current1Quarter: '1\u56db\u534a\u671f',
    current1Year: '1\u5e74',
    invalidGroupDisplayForm: '\u7121\u52b9\u306a groupDisplayForm',
    invalidGroupName: '\u7121\u52b9\u306a groupName',
    invalidDataType: '\u7121\u52b9\u306a dataType',
  },
  runninglegends: {
    title: '\u7a3c\u50cd\u72b6\u614b',
    textidle: '\u30a2\u30a4\u30c9\u30eb\u30fb\u77ed\u6642\u9593\u505c\u6b62\u30fb\u505c\u6b62',
    textrunning: '\u7a3c\u50cd\u4e2d'
  },
  savemachinestatetemplate: {
    changeMachineStateButton: '\u8a2d\u5099\u72b6\u614b\u3092\u5909\u66f4',
    changeMachineStateTitle: '\u8a2d\u5099\u72b6\u614b\u3092\u5909\u66f4',
    switch: '\u5207\u308a\u66ff\u3048\u5148\uff1a'
  },
  savereason: {
    applicableReasons: '\u9069\u7528\u53ef\u80fd\u306a\u7406\u7531',
    apply: '\u9069\u7528',
    applyWithComment: '\u30b3\u30e1\u30f3\u30c8\u4ed8\u304d\u3067\u9069\u7528',
    comment: '\u30b3\u30e1\u30f3\u30c8',
    currentReasonColon: '\u73fe\u5728\u306e\u7406\u7531\uff1a',
    errorNoDetails: '\u30b3\u30e1\u30f3\u30c8\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044',
    machineColon: '\u8a2d\u5099\uff1a',
    modesColon: '\u30e2\u30fc\u30c9\uff1a',
    multiple: '\u8907\u6570',
    noPeriod: '\u671f\u9593\u306a\u3057',
    noSelectedPeriod: '\u671f\u9593\u304c\u9078\u629e\u3055\u308c\u3066\u3044\u307e\u305b\u3093',
    nSelectedPeriods: '\u4ef6\u306e\u9078\u629e\u671f\u9593',
    periodColon: '\u671f\u9593\uff1a',
    periods: '\u671f\u9593',
    reasonColon: '\u7406\u7531\uff1a',
    reasonDetailsTitle: '\u7406\u7531\u306e\u8a73\u7d30',
    resetReasonButton: '\u65e2\u5b9a\u306b\u623b\u3059',
    saveReasonTitle: '\u7406\u7531\u3092\u8a2d\u5b9a',
    selectedPeriodsColon: '\u9078\u629e\u3057\u305f\u671f\u9593\uff1a',
    split: '\u5206\u5272',
    withComment: '\u30b3\u30e1\u30f3\u30c8\u4ed8\u304d'
  },
  savescrapreason: {
    submitbutton: '\u9001\u4fe1',
    detailsbutton: '\u8a73\u7d30\u4ed8\u304d',
    machineColon: '\u8a2d\u5099\uff1a',
    reasonColon: '\u7406\u7531\uff1a',
    scrapreasons: '\u4e0d\u826f\u5206\u985e',
    reasonDetailsTitle: '\u7406\u7531\u306e\u8a73\u7d30',
    errorNoDetails: '\u30b3\u30e1\u30f3\u30c8\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044',
    validparts: '\u826f\u54c1\u6570',
    noreason: '\u3053\u306e\u6a5f\u68b0\u306b\u306f\u4e0d\u826f\u7406\u7531\u304c\u8a2d\u5b9a\u3055\u308c\u3066\u3044\u307e\u305b\u3093'
  },
  scrapclassification: {
    title: '\u4e0d\u826f\u3092\u767b\u9332',
    partcount: '\u751f\u7523\u6570\uff1a',
    scrapcount: '\u4e0d\u826f\u6570\uff1a',
    unproducedcount: '\u672a\u751f\u7523\u6570\uff1a',
    setupcount: '\u6bb5\u53d6\u308a\u54c1\u6570\uff1a',
    noOperation: '\u5de5\u7a0b\u306a\u3057',
  },
  scrapstatus: {
    shiftscrap: '\u30b7\u30d5\u30c8\u306e\u4e0d\u826f',
    dayscrap: '\u5f53\u65e5\u306e\u4e0d\u826f',
    scrapDeclaration: '\u4e0d\u826f\u767b\u9332'
  },
  saveserialnumber: {
    serialNumberPlaceholder: '\u30b7\u30ea\u30a2\u30eb\u756a\u53f7\u2026'
  },
  sequencebar: {
    'sequence': '\u30b7\u30fc\u30b1\u30f3\u30b9 '
  },
  setupmachine: {
    noOperation: '\u5de5\u7a0b\u306a\u3057',
    setupsince: '\u6bb5\u53d6\u308a\u958b\u59cb\uff1a'
  },
  stopclassification: {
    title: '\u505c\u6b62',
    options: '\u8a73\u7d30\u30aa\u30d7\u30b7\u30e7\u30f3',
    reasonDetailsTitle: '\u7406\u7531\u306e\u8a73\u7d30',
  },
  reasoncommentdialog: {
    machineColon: '\u8a2d\u5099\uff1a',
    periodColon: '\u671f\u9593\uff1a',
    reasonColon: '\u7406\u7531\uff1a',
  },
  taskslist: {
    Late: '\u9045\u5ef6',
    lateTextAfter: '\u524d',
    lateTextBefore: '',
    Todo: '\u672a\u5b9f\u65bd',
    todoTextAfter: '',
    todoTextBefore: '\u6b8b\u308a ',
    Upcoming: '\u4e88\u5b9a',
    upcomingTextAfter: '\u5f8c',
    upcomingTextBefore: '',
    type: {
      ITaskTemplateMaintenance: '\u30e1\u30f3\u30c6\u30ca\u30f3\u30b9',
      ITaskTemplateQuality: '\u54c1\u8cea',
      ITaskTemplateDocAck: '\u30c9\u30ad\u30e5\u30e1\u30f3\u30c8',
      ITaskTemplateShiftChangeAck: '\u30b7\u30d5\u30c8\u958b\u59cb',
      ITaskTemplateShiftChangeMessage: '\u30b7\u30d5\u30c8\u7d42\u4e86'
    }
  },
  task: {
    Late: '\u9045\u5ef6',
    Todo: '\u672a\u5b9f\u65bd',
    Upcoming: '\u4e88\u5b9a',
  },
  toollifemachine: {
    noOperation: '\u5de5\u7a0b\u306a\u3057'
  },
  tr: {
    invalidKey: '\u7121\u52b9\u306a\u30ad\u30fc',
  },
  saveworkinfo: {
    WorkInfoTitle: '\u4f5c\u696d\u60c5\u5831'
  },
  rotationprogress: {
    page: '\u30da\u30fc\u30b8'
  },
  partproductionstatuspie: {
    noProductionInformation: '\u3053\u306e\u8a2d\u5099\uff0f\u30b0\u30eb\u30fc\u30d7\u306e\u751f\u7523\u60c5\u5831\u304c\u3042\u308a\u307e\u305b\u3093'
  },
  validatetoken: {
    noRoleDefined: '\u3053\u306e\u30ed\u30b0\u30a4\u30f3\u306b\u306f\u30ed\u30fc\u30eb\u304c\u5b9a\u7fa9\u3055\u308c\u3066\u3044\u307e\u305b\u3093\u3002\u8a2d\u5b9a\u3092\u5909\u66f4\u3057\u3066\u304f\u3060\u3055\u3044\u3002'
  },
  workexplorer: {
    checkLimits: '\u5236\u9650\u3092\u78ba\u8a8d',
    fillMandatoryField: '\u5fc5\u9808\u9805\u76ee\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044',
    reload: '\u518d\u8aad\u307f\u8fbc\u307f',
    saveNew: '\u65b0\u898f\u4fdd\u5b58'
  },
  workinfoslotlist: {
    noOperation: '\u5de5\u7a0b\u306a\u3057',
    missingOperation: '\u5de5\u7a0b\u304c\u3042\u308a\u307e\u305b\u3093',
    missing: '\u306a\u3057',
    headerTimeRange: '1. \u6642\u9593\u7bc4\u56f2',
    headerWorkInformations: '2. \u4f5c\u696d\u60c5\u5831\u306e\u671f\u9593'
  },
  workselection: {
    searchPlaceholder: '\u691c\u7d22\u2026'
  }
};

function setAtsoraLocale (locale) {
  if (typeof moment !== 'undefined') {
    moment.locale(locale);
  }
  ATSORA_CATALOG = ATSORA_LOCALE_CATALOG[locale];
  ATSORA_COMPONENT_CATALOG = ATSORA_LOCALE_COMPONENT_CATALOG[locale];
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.setAttribute('lang', locale);
  }
}

// Set the 'default' locale by default
setAtsoraLocale('default');
