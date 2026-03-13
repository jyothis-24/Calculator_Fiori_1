sap.ui.define([
    "sap/ui/core/mvc/Controller",
     "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("com.applexus.project1.controller.View1", {
        // onInit() {
        // },
        // onPress: function(oEvent) {
        //     var op = oEvent.getSource().getText();
        //     var val1 = parseFloat(this.byId("in1").getValue());
        //     var val2 = parseFloat(this.byId("in2").getValue());
        //     var oResult = this.byId("in3");

        //     var result;

        //     switch(op) {
        //         case "+": result = val1 + val2; break;
        //         case "-": result = val1 - val2; break;
        //         case "*": result = val1 * val2; break;
        //         case "/": 
                   
        //             result = val1 / val2; 
        //             break;
        //     }

        //     oResult.setValue(result);
        // }

         onInit: function () {
            this.firstNumber = null;   // store first operand
            this.secondNumber = null;  // store second operand
            this.operator = null;      // store operator
            this.isNewInput = true;    // whether to start new input in display
        },
 
        onPress: function (oEvent) {
            var btnText = oEvent.getSource().getText();
            var oInput = this.byId("in1");
            var currentVal = oInput.getValue();
 
            // Clear button
            if (btnText === "C") {
                this.firstNumber = null;
                this.secondNumber = null;
                this.operator = null;
                this.isNewInput = true;
                oInput.setValue("");
                return;
            }
 
            // Operator buttons
            if (["+", "-", "X", "/"].includes(btnText)) {
                if (currentVal === "") {
                    MessageToast.show("Enter a number first");
                    return;
                }
                this.firstNumber = parseFloat(currentVal);
                this.operator = btnText;
                this.isNewInput = true; // start fresh for second number
                return;
            }
 
            // Equals button
            if (btnText === "=") {
                if (this.firstNumber === null || this.operator === null) {
                    MessageToast.show("Incomplete operation");
                    return;
                }
                this.secondNumber = parseFloat(currentVal);
                var result;
                switch (this.operator) {
                    case "+":
                        result = this.firstNumber + this.secondNumber;
                        break;
                    case "-":
                        result = this.firstNumber - this.secondNumber;
                        break;
                    case "X":
                        result = this.firstNumber * this.secondNumber;
                        break;
                    case "/":
                        if (this.secondNumber === 0) {
                            MessageToast.show("Cannot divide by zero");
                            return;
                        }
                        result = this.firstNumber / this.secondNumber;
                        break;
                }
                oInput.setValue(result);
                // Reset for next operation
                this.firstNumber = result;
                this.secondNumber = null;
                this.operator = null;
                this.isNewInput = true;
                return;
            }
 
            // Digit buttons
            if (this.isNewInput) {
                oInput.setValue(btnText);
                this.isNewInput = false;
            } else {
                oInput.setValue(currentVal + btnText);
            }
        }
    });
});