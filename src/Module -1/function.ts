

// function totalPrice(a: number, b: number){
//     console.log("total price : ", a +b)
// }
// let price1: number = 500;
// let price2 : number = 300

// // let total1 = price1 + price2
// // console.log(total1)
// totalPrice(price1,price2)

// let price3: number = 1500;
// let price4 : number = 700

// // let total2 = price3 + price4
// // console.log(total2)
// totalPrice(price3,price4);
// // function : It is a reusable block of code that performs a particular task

// // how to define a function
// function greet(name: string){
//     console.log("welcome , " + name + " to the typescriopt")
// }

// greet("John");
// greet("Amit");
// greet("Murphy");

// // Write a function named calculateSalary() that accepts two numbers: basic salary and bonus.

// // input(by passing argument to the function) --------------> Function --------------> output(return)

// // Call the function for these employees:
// // Employee	        Basic salary	        Bonus
// // Rahul	        ₹25,000	                ₹5,000
// // Amit	            ₹35,000	                ₹7,000
// // Priya	        ₹45,000	                ₹10,000
// // Display the total salary for each employee.

// const salary = function(salary: number, bonus: number){
//     // console.log("total salary : ", salary + bonus)
//     return salary + bonus
// }

// let ans = salary(25000, 5000);
// console.log(ans)

// Employee Salary Calculation
// Create three functions:
// 1. calculateSalary(basicSalary, bonus) — Returns basic salary + bonus.
// 2. calculateTax(totalSalary) — Returns 10% of the total salary.
// 3. calculateInHandSalary(totalSalary, tax) — Returns the remaining salary after tax.

// function calculateSalary(basicSalary: number, bonus: number){
//     let totalSalary  =  basicSalary + bonus;
//     return totalSalary;
// }

// function calculateTax(totalSalary: number){
//     let tax = totalSalary * 10/100 ;
//     return tax;
// }

// function calculateInHandSalary(totalSalary: number, tax: number){
//     let inhandSalary = totalSalary - tax;
//     return inhandSalary;
// }

// let totalSalary = calculateSalary(40000, 3456)
// let tax = calculateTax(totalSalary);
// let inhandSalary = calculateInHandSalary(totalSalary,tax);


// console.log("total salary : ", totalSalary)
// console.log("Tax : ", tax);
// console.log("InhandSalary : ", inhandSalary);

// Question
// An online shopping website processes orders using different functions.

// A customer purchases 3 products at ₹2,000 each and has ₹7,000 in their wallet.

// Create the following five functions:
// 1. calculateTotal(price, quantity) — Returns the total purchase amount.
// 2. applyDiscount(total, discount = 10) — Returns the amount after applying the discount percentage. The default discount is 10%.
// 3. calculateGST(amount) — Returns 18% GST on the given amount.
// 4. calculateFinalBill(amount, gst, deliveryCharge = 100) — Returns the final bill including GST and delivery charges.
// 5. checkPayment(walletBalance, finalBill) — Returns "Payment Successful" if the wallet has sufficient balance, 
// otherwise "Insufficient Balance".

function calculateTotal(price: number, quantity: number): number {
    return price * quantity;
}

function applyDiscount(total: number, discount: number = 10): number {
    return total - (total * discount / 100);
}

function calculateGST(amount: number): number {
    return amount * 0.18;
}

function calculateFinalBill(amount: number, gst: number, deliveryCharge: number = 100): number {
    return amount + gst + deliveryCharge;
}

function checkPayment(walletBalance: number, finalBill: number): string {
    return walletBalance >= finalBill ? "Payment Successful" : "Insufficient Balance";
}

console.log(calculateTotal(30000,4))