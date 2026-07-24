let userpin = "1234";
let Currentbalance = 1000;
let Pin = "1234"; 
let SelectedOperation = "1.Withdraw"; 
let transactionAmount = 200; 
let newPin = "5678"; 

if (Pin !== userpin) {
    console.log("Wrong PIN!");
} else {
    if (SelectedOperation == "1.Withdraw") {
        if (transactionAmount <= Currentbalance) {
            Currentbalance = Currentbalance -transactionAmount;
            console.log("Withdraw successful");
        } else {
            console.log("Not enough balance");
        }
    } else if (SelectedOperation == "2.Deposit") {
        if (transactionAmount > 0) {
            Currentbalance = Currentbalance + transactionAmount;
            console.log("Deposit successful");
        } else {
            console.log("Deposit must be greater than zero");
        }

    } else if (SelectedOperation == "3.Check the current balance") {
        console.log("Currentbalance: " + Currentbalance);

    } else if (SelectedOperation == "4.ChangePIN") {
        if (newPin.length == 4) {
            userpin = newPin;
            console.log("PIN changed successfully");
        } else {
            console.log("PIN must be 4 digits");
        }
    }
}