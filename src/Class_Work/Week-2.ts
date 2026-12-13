// //   let prices: number[] =[500, 1200, 800, 1500, 2000]
// //   //Change the price to index 2 to 900
// //   prices[2] = 900
// //   //Increase the first price by 100
// //   prices[0]! += 100
// //   //Reduce the last price by 50
// //   prices[4]! -= 50
// //   //Print the updated array
// //   console.log("Updated prices:", prices)
// //   //Print the Sum of all prices
// //   const sum = prices.reduce((total, price) => total + price, 0)
// //   console.log("Sum of prices:", sum)

// //   let sum=0
// //   for (let i=0; i<prices.length; i++){
// //     sum = sum + prices[i]
// //   }
// //     console.log("Sum of prices using for loop:", sum)

// //==========================

// let num: [number, number, number, number, number] = [10, 20, 30, 40, 50]
// //find Maximum and minimum element in the array
// let max: number = num[0]
// let min: number = num[0]
// const length: number = num.length

// for (const value of num.slice(1)) {
//   if (value > max) {
//     max = value
//   }
//   if (value < min) {
//     min = value
//   }
// }
// console.log("Maximum element:", max)
// console.log("Minimum element:", min)
// //==========================

// //Methods: includes(), indexOf(), push(), pop(), shift(), unshift(), splice(), slice(), join(), reverse(), sort()
// //Math.max(), Math.min(), Math.floor(), Math.ceil(), Math.round(), Math.random()
// let numbers: number[] = [5, 10, 15, 20, 25]
// // console.log("Includes 15:", numbers.includes(15)) // true
// // console.log("Index of 20:", numbers.indexOf(20)) // 3   
// // let max = Math.max(...numbers)
// // let min = Math.min(...numbers)
// // console.log("Max:", max) // 25
// // console.log("Min:", min) // 5

// //==================================================================
// // Online Store Product Price Analysis

// // An online shopping store maintains the following product prices:
// // let prices: number[] = [1200, 450, 2500, 800, 1500, 300, 950];

// // Write a TypeScript program to perform the following tasks:

// // Check whether a product costing ₹800 is available and find its index in the array.
// // Extract the products from index 2 to index 5 (excluding index 5) into a new array.
// // Find the maximum and minimum product prices using built-in methods.
// // Sort all product prices in descending order and display the second-highest price.
// // Reverse the sorted array, then calculate and display the sum of all product prices.

// // let prices: number[] = [1200, 450, 2500, 800, 1500, 300, 950];

// // // Check whether a product costing ₹800 is available and find its index in the array.
// // const targetPrice: number = 800
// // const isAvailable: boolean = prices.includes(targetPrice)
// // const index: number = prices.indexOf(targetPrice)

// // console.log(`Product costing ₹${targetPrice} is ${isAvailable ? '' : 'not '}available.`)
// // console.log(`Index of the product: ${index}`)   

// // // Extract products from index 2 to index 5 (excluding index 5).
// // const selectedPrices: number[] = prices.slice(2, 5)
// // console.log("Products from index 2 to 4:", selectedPrices)

// // // Find the maximum and minimum prices.
// // const maximumPrice: number = Math.max(...prices)
// // const minimumPrice: number = Math.min(...prices)
// // console.log("Maximum product price:", maximumPrice)
// // console.log("Minimum product price:", minimumPrice)

// // // Sort prices in descending order and report the second-highest price.
// // const sortedPrices: number[] = [...prices].sort((a, b) => b - a)
// // const secondHighestPrice: number | undefined = sortedPrices[1]
// // if (secondHighestPrice === undefined) {
// //   throw new Error("At least two product prices are required.")
// // }
// // console.log("Prices in descending order:", sortedPrices)
// // console.log("Second-highest price:", secondHighestPrice)

// // // Reverse the sorted order and calculate the total.
// // const reversedPrices: number[] = [...sortedPrices].reverse()
// // const totalPrice: number = reversedPrices.reduce((total, price) => total + price, 0)
// // console.log("Reversed sorted prices:", reversedPrices)
// // console.log("Sum of all product prices:", totalPrice)

// //==========================================================================

// //functions

//  //Function: It is a reuable block of code that performs a specific task. It can take input parameters and return a value. Functions help in organizing code, improving readability, and promoting code reusability.  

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
