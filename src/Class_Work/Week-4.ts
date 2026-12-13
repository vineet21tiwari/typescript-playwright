 //ArrowFunction: it is shorter way of writing using the => operator. It is also called fat arrow function. It is introduced in ES6 version of JavaScript.

 function add(a: number, b: number): number {
    return a + b;
 }

 const add1 = (a: number, b: number): number => {
    return a + b;
 }

 const add2 = (a: number, b: number): number => a + b;
 const checkEligibility = (age: number): string => {
    if (age >= 18) {
        return "Eligible to vote";
    }
    else {
        return "Not eligible to vote";
    }
 }

console.log(add(5, 10)); // Output: 15
console.log(add1(5, 10)); // Output: 15
console.log(add2(5, 10)); // Output: 15
console.log(checkEligibility(20)); // Output: Eligible to vote
console.log(checkEligibility(15)); // Output: Not eligible to vote


// create three ArrowFunctions:
// calcualteSalary() ----> accept basic salary and bonus 
// calulateTax() ---> calculate 10% tax on the total salary
// calculateInHand() ---> calculate salary after tax


const calculateSalary = (salary: number , bonus: number): number => salary + bonus;
const calculateTax = (salary: number): number => salary * 0.1;
const calculateInHand = (salary: number , tax: number): number => salary - tax;

const total = calculateSalary(40000, 10000)
const tax = calculateTax(total)
const finalSalary = calculateInHand(total,tax);

console.log("final salary : ", finalSalary);  

//================================================================
// Online Shopping Bill Calculation
// An online shopping platform provides a discount of 15% on the total purchase amount and charges 18% GST on the discounted amount.

// Create four arrow functions:
// 1. calculateTotal(price, quantity) — Returns the total product price.
// 2. calculateDiscount(total) — Returns 15% of the total amount.
// 3. calculateGST(discountedAmount) — Returns 18% GST on the discounted amount.
// 4. calculateFinalBill(total, discount, gst) — Returns the final payable amount.
// Call all four functions in sequence, passing the result of each calculation to the 
// appropriate function.

const calculateTotal = (price: number, quantity: number): number => price * quantity;
const calculateDiscount = (total: number): number => total * 0.15;
const calculateGST = (discountedAmount: number): number => discountedAmount * 0.18;
const calculateFinalBill = (total: number, discount: number, gst: number): number => total - discount + gst;

const totalAmount = calculateTotal(2000, 5);
const discount = calculateDiscount(totalAmount);
const discountedAmount = totalAmount - discount;
const gst = calculateGST(discountedAmount);
const finalBill = calculateFinalBill(totalAmount, discount, gst);

console.log("Final Bill: ", finalBill);

//================================================================



 
