const salaries = [20000, 35000, 45000, 28000, 60000, 75000, 32000, 50000];

// The company wants to process employee salaries according to the following requirements:
// 1. Calculate the total and average salary of all employees using forEach().
// 2. Select employees earning ₹30,000 or above using filter().
// 3. Give eligible employees a salary increment using map():
//    - Salary below ₹50,000: 20% increment.
//    - Salary of ₹50,000 or above: 10% increment.
// 4. Deduct 10% tax from the updated salaries using map().
// 5. Select employees whose final salary is ₹40,000 or above using filter().
// 6. Print each selected employee's final salary using forEach().
// 7. Find the first employee whose final salary exceeds ₹50,000 using find().

let totalSalary: number = 0;

salaries.forEach((salary)=>{
    totalSalary = totalSalary + salary
})

const averageSalary = totalSalary / salaries.length;

console.log("Total salary : ", totalSalary);
console.log("Average salary : ", averageSalary);
// const eligibleSalaries1 = [10,20, 30 ,40]
const eligibleSalaries = salaries.filter((i)=>{
    return i >= 30000;
})
// filter---> newArray = [35000,45000,60000,75000,32000,50000]

console.log("Eligible salaries : ", eligibleSalaries);
const updatedSalaries = eligibleSalaries.map((salary)=>{
    if(salary < 50000){
        return salary + salary*0.20;
    }
    else{
        return salary + salary*0.10;
    }
});
// map ----> newArray = [24000,]
console.log("Upated salary after tax increment : ", updatedSalaries);

const finalSalaries = updatedSalaries.map((salary)=>{
    return salary - salary*0.10;
})
console.log("Final Salary : ", finalSalaries)

