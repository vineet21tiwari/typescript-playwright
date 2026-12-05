// // ArrowFunction : it is shorter way of writing a function using the => operator
// function add(a: number , b: number): number{
//     return a + b;
// }

// const add1 = (a : number, b: number): number => {
//     return a + b;
// }

// const add2 = (a : number, b: number): number => a + b;

// const greet = (): void => {
//     console.log("Welcome to typescript")
// }

// const checkEligibility = (age : number): string => {
//     if(age>=18){
//         return "Eligible"
//     }
//     else{
//         return "Not eligible"
//     }
// }
// console.log(add(10,20));
// console.log(add1(10,20));
// console.log(add2(10,20));
// console.log(checkEligibility(21))
// greet()

// // create three ArrowFunctions:
// // calcualteSalary() ----> accept basic salary and bonus 
// // calulateTax() ---> calculate 10% tax on the total salary
// // calculateInHand() ---> calculate salary after tax

// const calculateSalary = (salary: number , bonus: number): number => salary + bonus;
// const calculateTax = (salary: number): number => salary * 0.1;
// const calculateInHand = (salary: number , tax: number): number => salary - tax;

// const total = calculateSalary(40000, 10000)
// const tax = calculateTax(total)
// const finalSalary = calculateInHand(total,tax);

// console.log("final salary : ", finalSalary);
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Online Shopping Bill Calculation
// An online shopping platform provides a discount of 15% on the total purchase amount and charges 18% GST on the discounted amount.

// Create four arrow functions:
// 1. calculateTotal(price, quantity) — Returns the total product price.
// 2. calculateDiscount(total) — Returns 15% of the total amount.
// 3. calculateGST(discountedAmount) — Returns 18% GST on the discounted amount.
// 4. calculateFinalBill(total, discount, gst) — Returns the final payable amount.
// Call all four functions in sequence, passing the result of each calculation to the 
// appropriate function.

const calculateTotal = (price: number, quantity: number = 2, shopDiscount?: number): number => price * quantity + (shopDiscount ?? 0);
const calculateDiscount = (total: number): number => total * 0.15;
const calculateGST = (discountedAmount: number): number => discountedAmount * 0.18;
const calculateFinalBill = (total: number, discount: number = 500, gst: number = 1000): number => total - discount + gst;

const total = calculateTotal(2000,10)
const discount = calculateDiscount(total);
const discountedAmount = total - discount;
const gst = calculateGST(discountedAmount);
const finalBill = calculateFinalBill(total,discount,gst);

console.log("Total Amount : ", total);
console.log("Discount : ", discount);
console.log("Dscounted Amount : ", discountedAmount);
console.log("GST : ", gst);
console.log("Final Bill : ", finalBill);