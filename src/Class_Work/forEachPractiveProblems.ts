const numbers = [15,20,35,50,55,60,75,32,85,28,90,45]

// print only those elements whose index are even
numbers.forEach((value,index)=>{
    if(index%2==0){
        console.log(value)
    }
})

// calculate total, average, passed and failed students
// passing marks = 40

let total: number = 0;
let passed: number = 0;
let failed: number = 0

numbers.forEach((value)=>{
    total = total + value;

    if(value >= 40){
        passed++;
    }
    else{
        failed++
    }
});

const average = total/numbers.length
console.log()

//Identify the first, middle and last elements

numbers.forEach((value,index,arr)=>{
    if(index==0){
        console.log(value,"- first element")
    }
    else if(index==arr.length-1){
        console.log(value," - last element")
    }
    else{
        console.log(value," - middle element")
    }
})

//find the maximum and minimum elements in the array
let max = numbers[0];
let min = numbers[0];

numbers.forEach((value) => {
    if (value > max) {
        max = value;
    }
    if (value < min) {
        min = value;
    }
});

console.log(`Maximum element: ${max}`);
console.log(`Minimum element: ${min}`);