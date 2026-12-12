const numbers: number[] = [10,20,30,40,50]

// for(let num of numbers){
//     console.log(num)
// }
// console.log()
// for(let num of numbers){
//     console.log(num*num)
// }
// console.log()
// for(let num of numbers){
//     console.log(num*2)
// }

const display = (value : number): void =>{
    console.log(value)
}

const square = (value : number): void =>{
    console.log(value*value)
}

const double = (value : number): void =>{
    console.log(value*2)
}

const myForEach = (arr: number[], callback: (value: number)=> void): void =>{
    for(let num of arr){
        callback(num)
    }
}

numbers.forEach(display)

// myForEach(numbers,display)
// myForEach(numbers,square)
// myForEach(numbers,double)

