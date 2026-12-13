// const numbers = [15,20,35,50,55,60,75,32,85,28,90,45];

// const passedStudents = numbers.filter((value)=>{
//     return value >= 40;
// })
// console.log(passedStudents)

// // FIND STUDENTS SCORING BETWEEN 50 AND 80
// const inBetweenStudents = numbers.filter((value)=>{
//     return value >= 50 && value <= 80;
// })

// console.log(inBetweenStudents)

// // find first passed student

// const firstPassedStudent = numbers.find((value)=>{
//     return value >= 40
// })

// console.log(firstPassedStudent)

const salaries = [20000,30000,40000,50000,60000]

const updatedSalaries: number[] = [];

salaries.forEach((value)=>{
    const updatedSalary = value + value*0.10;
    updatedSalaries.push(updatedSalary);
})
console.log(updatedSalaries)

const calculateIncrement = (salary: number): number =>{
    return salary + salary*0.10;
}
console.log(calculateIncrement(30000))

const updatedNewSalalries = salaries.map(calculateIncrement);
const updatedNewSalalries2 = salaries.map((salary: number): number=>{
    return salary + salary*0.10
}).filter((value)=>{
    return value >=45000
})

console.log(updatedNewSalalries)
console.log(updatedNewSalalries2)
