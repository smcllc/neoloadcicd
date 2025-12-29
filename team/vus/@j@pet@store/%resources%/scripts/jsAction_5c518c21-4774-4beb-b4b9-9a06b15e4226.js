// Javascript skeleton.
// Edit and adapt to your needs.
// The documentation of the NeoLoad Javascript API
// is available in the appendix of the documentation.

// Get variable value from VariableManager
var myVar = context.variableManager.getValue("COrderNumber");
if (myVar==null) {
        context.fail("Variable ''COrderNumber' not found");
}

// Log the information about this iteration

logger.info("ORder Number: "+  myVar);
