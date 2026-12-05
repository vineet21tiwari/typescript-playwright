// Online Store Product Price Analysis

// An online shopping store maintains the following product prices:
// let prices: number[] = [1200, 450, 2500, 800, 1500, 300, 950];

// Write a TypeScript program to perform the following tasks:

// Check whether a product costing ₹800 is available and find its index in the array.
// Extract the products from index 2 to index 5 (excluding index 5) into a new array.
// Find the maximum and minimum product prices using built-in methods.
// Sort all product prices in descending order and display the second-highest price.
// Reverse the sorted array, then calculate and display the sum of all product prices.

let prices: number[] = [1200, 450, 2500, 800, 1500, 300, 950];

console.log("is 800 available? ", prices.includes(800))
console.log("Index of 800: ", prices.indexOf(800))

let selectedPrice = prices.slice(2,5)
console.log("Selected price : ", selectedPrice)

let maximum = Math.max(...prices);
let minimum = Math.min(...prices);


console.log("Maximum price : ", maximum)
console.log("Minimum Price : ", minimum)


prices.sort((a,b) => b - a);
console.log("Descending order : ", prices)
console.log("Second highest price : ", prices[1])

prices.reverse();
console.log("Reversed array : ", prices)