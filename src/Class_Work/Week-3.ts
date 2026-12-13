//  //how to define a function in typescript
// // function functionName(parameter1: type, parameter2: type): returnType {
// //   // function body
// //   return value;
// // }
// function greet(name: string){
//     console.log(`Hello, ${name}! Welcome to TypeScript!`)
// }
// greet("Asif"); // calling the function
// greet("John"); // calling the function again
// greet("Jane") // calling the function again


// //Write a function named calculateSalary() that accepts two number: basic salary and bonus.
// //Call the fuction for these employees and print their total salary.
// //Employee 1: Basic Salary = 50000, Bonus = 10000
// //Employee 2: Basic Salary = 60000, Bonus = 15000
// //Employee 3: Basic Salary = 55000, Bonus = 12000
// //Display the total salary for each employee in the console.

// function calculateSalary(basicSalary: number, bonus: number): number {
//   return basicSalary + bonus
// }

// let JaySalary = calculateSalary(50000, 10000);
// let JohnSalary = calculateSalary(60000, 15000);
// let JaneSalary = calculateSalary(55000, 12000);

// console.log("Total salary for Employee 1:", JaySalary);
// console.log("Total salary for Employee 2:", JohnSalary);
// console.log("Total salary for Employee 3:", JaneSalary);   

// //========================================================================

//// Employee Salary Calculation
// Create three functions:
// 1. calculateSalary(basicSalary, bonus) — Returns basic salary + bonus.
// 2. calculateTax(totalSalary) — Returns 10% of the total salary.
// 3. calculateInHandSalary(totalSalary, tax) — Returns the remaining salary after tax.

function calculateSalary(basicSalary: number, bonus: number){
    let totalSalary  =  basicSalary + bonus;
    return totalSalary;
}

function calculateTax(totalSalary: number){
    let tax = totalSalary * 10/100 ;
    return tax;
}

function calculateInHandSalary(totalSalary: number, tax: number){
    let inhandSalary = totalSalary - tax;
    return inhandSalary;
}

let totalSalary = calculateSalary(40000, 3456)
let tax = calculateTax(totalSalary);
let inhandSalary = calculateInHandSalary(totalSalary,tax);


console.log("total salary : ", totalSalary)
console.log("Tax : ", tax);
console.log("InhandSalary : ", inhandSalary);
//========================================================================

//Question
// An online shopping website processes orders using different functions.

// A customer purchases 3 products at ₹2,000 each and has ₹7,000 in their wallet.

// Create the following five functions:
// 1. calculateTotal(price, quantity) — Returns the total purchase amount.
// 2. applyDiscount(total, discount = 10) — Returns the amount after applying the discount percentage. The default discount is 10%.
// 3. calculateGST(amount) — Returns 18% GST on the given amount.
// 4. calculateFinalBill(amount, gst, deliveryCharge = 100) — Returns the final bill including GST and delivery charges.
// 5. checkPayment(walletBalance, finalBill) — Returns "Payment Successful" if the wallet has sufficient balance, other
//wise "Insufficient Balance".

function calculateTotal(price: number, quantity: number) {
    return price * quantity;
}

function applyDiscount(total: number, discount: number = 10){
    return total - (total * discount / 100);
}

function calculateGST(amount: number){
    return amount * 18 / 100;
}

function calculateFinalBill(amount: number, gst: number, deliveryCharge: number = 100){
    return amount + gst + deliveryCharge;
}

function checkPayment(walletBalance: number, finalBill: number): string {
    if (walletBalance >= finalBill) {
        return "Payment Successful";
    }

    return "Insufficient Balance";
}

let purchaseTotal = calculateTotal(2000, 3);
let discountedAmount = applyDiscount(purchaseTotal);
let gst = calculateGST(discountedAmount);
let finalBill = calculateFinalBill(discountedAmount, gst);
let paymentStatus = checkPayment(7000, finalBill);

console.log("Purchase total:", purchaseTotal);
console.log("Discounted amount:", discountedAmount);
console.log("GST:", gst);
console.log("Final bill:", finalBill);
console.log("Payment status:", paymentStatus);