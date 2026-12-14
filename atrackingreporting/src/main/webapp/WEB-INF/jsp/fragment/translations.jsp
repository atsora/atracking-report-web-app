<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="spring" uri="http://www.springframework.org/tags"%>
<%-- Texts of the scripts in the current language: keys js.* of messages*.properties, to use with tr() of translate.js --%>
<c:set var="scriptTexts" value="ok,cancel,previous,next,information,warning,error,confirmation,pleaseWait,configuration,fileNotFound,search,clearSearch,selectAll,selectOption,selectOptions,noResult,changeMachines,selectMachine,selectMachines,noMachine,noMachineSelected,allMachinesSelected,machineRequired,machinesRequired,noFilter,company,companies,department,departments,category,categories,subcategory,subcategories,cell,cells,group,groups,changeSelection,selectItem,selectItems,noItemSelected,allItemsSelected,itemRequired,itemsRequired,parameterRequired,incorrectValue,datesRequired,startDateRequired,endDateRequired,datesOrder,machineMustBeSelected,elementMustBeSelected,noFavorite,edit,view,delete,addFavorite,favoriteAdded,favoriteUpdated,favoriteDeleted,favoriteDeleteConfirmation,favoriteInvalidParameters,viewInvalidParameters,noDescription,descriptionError,printReport,exportReport,startSlideshow,updateParameters,invalidPageRange,slideshowInvalidParameters,invalidPageNumber,pageError,pageErrorDetails,tocError,oldParameter,generating,runError" />
<script type="text/javascript">
var REPORT_TRANSLATION = {
<c:forTokens var="key" items="${scriptTexts}" delims=",">  "${key}": "<spring:message code='js.${key}' javaScriptEscape='true' />",
</c:forTokens>};
</script>
