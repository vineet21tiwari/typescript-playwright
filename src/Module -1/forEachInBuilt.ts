// const fruits: string[] = ["Apple","Mango","Banana"]

// fruits.forEach((fruit,index,arr)=>{
//     console.log(index,fruit,arr.length)
// })

// const numbers: number[] = [10,20,30]

// const result = numbers.forEach((num)=>{
//     return num *2
// })

// console.log(result)

// Employee salary processing using callbacks and forEach()
// Given the following employee salaries:
// const salaries = [25000, 35000, 50000, 75000];


// Create two separate functions:
// - calculateBonus() — Prints a 10% bonus for the given salary.
// - calculateTax() — Prints a 5% tax for the given salary.
// Pass both functions separately to forEach() without writing any additional loops.

const salaries = [25000, 35000, 50000, 75000];

const calculateBonus = (salary: number,pos: number,arr : number[]): void => {
    console.log(salary*0.10)
    console.log("positin of element is ", pos)
    console.log(arr)
}

const calculateTax = (salary: number): void =>{
    console.log(salary*0.05)
}

console.log("Bonus")
salaries.forEach(calculateBonus)

console.log("Tax")
salaries.forEach(calculateTax)