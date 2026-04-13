var readLineSync = require('readline-sync');   // enable reading from the console

var currentAvg = readLineSync.questionFloat("What is the average currently? ");

var input = readLineSync.question("Enter exam scores (e.g. 100,90,80): ");
var scores = input.split(",").map(s => Number(s.trim()));

for (var i = 0; i < scores.length; i++) {

    var studentTestScore = scores[i];
    var finalAvg = (currentAvg * 0.75) + (studentTestScore * 0.25);
    var studentGrade = "";

    if (studentTestScore < 0 || studentTestScore > 100) {
        studentGrade = "Invalid entry";
    } else if (finalAvg > 89.5) {
        studentGrade = "A";
    } else if (finalAvg > 79.5) {
        studentGrade = "B";
    } else if (finalAvg > 69.5) {
        studentGrade = "C";
    } else if (finalAvg > 59.5) {
        studentGrade = "D";
    } else {
        studentGrade = "F";
    }

    var status;

    if (finalAvg > currentAvg) status = "Improved";
    else if (finalAvg < currentAvg) status = "Declined";
    else status = "Same";

    console.log("\nScore: " + studentTestScore);
    console.log("Final Average: " + finalAvg.toFixed(2));
    console.log("Grade: " + studentGrade);
    console.log("Status: " + status);
}
