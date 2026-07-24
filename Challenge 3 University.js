let studentName = "Ahmed";
let AttendancePercentage = 85;
let MidtermScore = 25;
let FinalExamScore = 45;
let AssignmentScore = 25;
let TuitionPaymentStatus= "Paid";
let total = MidtermScore+FinalExamScore +AssignmentScore ;
if (TuitionPaymentStatus!= "Paid") {
    console.log("You cannot view your results.");
} else if (AttendancePercentage < 75) {
    console.log("Student Failed .");
} else {
    console.log("Student Report ");
    console.log("Student Name: "+ studentName);
    console.log("Total Score: "+ total);
    if (total >= 90) {
        console.log("Letter Grade: A");
        console.log("You are eligible for a scholarship.");
    } else if (total >= 80) {
        console.log("Letter Grade: B");
    } else if (total >= 70) {
        console.log("Letter Grade: C");
    } else if (total >= 50) {
        console.log("Letter Grade: D");
    } else {
        console.log("Letter Grade: F");
    }

    if (total >= 50) {
        console.log("Academic Status: Pass");
    } else {
        console.log("Academic Status: Fail");
    }
}