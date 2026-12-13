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
// 1. Calculate the total and average salary of all employees using forEach().
salaries.forEach((salary) => {
    totalSalary = totalSalary + salary;
})

const averageSalary: number = totalSalary / salaries.length;

console.log(`Total Salary: ₹${totalSalary}`);
console.log(`Average Salary: ₹${averageSalary}`);

const eligibleSalaries = salaries.filter((salary) => salary >= 30000);

console.log(`Eligible Salaries (₹30,000 or above):`, eligibleSalaries);

const updatedSalaries = eligibleSalaries.map((salary) => {
    if (salary < 50000) {
        return salary + (salary * 0.2);
    } else {
        return salary + (salary * 0.1);
    }
});
console.log(`Updated Salaries:`, updatedSalaries);

// 4. Deduct 10% tax from the updated salaries using map().
const finalSalaries = updatedSalaries.map((salary) => salary - (salary * 0.1));
console.log(`Final Salaries after Tax:`, finalSalaries);

// 5. Select employees whose final salary is ₹40,000 or above using filter().
const selectedSalaries = finalSalaries.filter((salary) => salary >= 40000);

// 6. Print each selected employee's final salary using forEach().
selectedSalaries.forEach((salary) => {
    console.log(`Selected Final Salary: ₹${salary}`);
});

// 7. Find the first employee whose final salary exceeds ₹50,000 using find().
const firstSalaryAbove50000 = finalSalaries.find((salary) => salary > 50000);
console.log(`First Final Salary above ₹50,000:`, firstSalaryAbove50000);

