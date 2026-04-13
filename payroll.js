const readline = require("readline-sync");

let employees = []; // array 

for (let i = 0; i < 3; i++){ // employee loop

let name = readline.question("Name:");
let hours = Number(readline.question("Hours Worked:")); // input variables
let wage = Number(readline.question("Hourly Wage"));

if (wage <= 0)
   {console.log("Wage is invalid");
    i--;
 continue; // validate wage requirement
   }

if (hours < 0 || hours > 80) {
    console.log("Hours are invalid");
    i--;
    continue; // validate hours requirement
}

let normalHours = Math.min(hours,40);
let overtimeHours = Math.max(hours - 40, 0);
let normalPay = normalHours * wage;
let overtimePay = overtimeHours * wage * 1.5;
let totalPay = normalPay + overtimePay;

employees.push({
name,
hours,
normalPay,
overtimePay,
totalPay
});

} // employee loop ends

let highest = employees[0];
for(let emp of employees){
    if(emp.totalPay > highest.totalPay){
        highest = emp;
    }
}

console.log("\n Payroll Report");

for (let emp of employees){
    console.log(`Name: ${emp.name}`)
    console.log(`Hours: ${emp.hours}`)
    console.log(`Normal: $${emp.normalPay.toFixed(2)}`)
    console.log(`Overtime: $${emp.overtimePay.toFixed(2)}`)
    console.log(`Total: $${emp.totalPay.toFixed(2)}`) // lists employee payroll informtion/history
}

console.log(`Highest Paid: ${highest.name} ($${highest.totalPay.toFixed(2)})`);
