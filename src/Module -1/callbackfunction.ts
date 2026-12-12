// // step 1 : create a normal arrow function

// const greet = (): void => {
//     console.log("welcome to callback function introduction")
// };

// const goodBye = (): void => {
//     console.log("GoodBye")
// }

// const display = (value: number): void => {
//     console.log(value);
// }
// display(100)

// greet()

// const execute = (playwright: () => void): void =>{
//     playwright();

// }
// const execute2 = (playwright: (value: number ) => void): void =>{
//     playwright(100);

// }
// execute(greet);
// execute(goodBye);
// execute2(display)

const add = (a: number , b :  number)=>{
    return a + b;
}
const subtract = (a: number , b :  number)=>{
    return a - b;
}
const multiply = (a: number , b :  number)=>{
    return a * b;
}
const multiplyThree = (a: number , b :  number, c : number)=>{
    return a * b*c;
}
const divide = (a: number , b :  number)=>{
    return a / b;
}
const modulas = (a: number , b :  number)=>{
    return a % b;
}

const calculate = (num1 : number, num2 : number, operation: (a: number, b: number)=> number): number => {
    console.log("calcualtion started")

    const result = operation(num1, num2);

    console.log("calculation completed")

    return result;
}

calculate(20,10,add);
calculate(20,10,subtract);
calculate(20,10,multiply);
calculate(20,10,divide);
let result = multiplyThree(10,20,30)





































