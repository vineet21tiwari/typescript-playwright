// step 1: crate a normail arrow function

const greet = (name: string = "Guest"): void => {
    console.log(`Hello, ${name}! Welcome to callback function introduction`);
};

const goodBye = (): void => {
    console.log("Goodbye");
};

const display = (value: number): void => {
    console.log(`The value is: ${value}`);
};
display(100);
greet()

const execute = (callback: () => void): void => {
    callback();
};

execute(greet); // Output: Hello, ! Welcome to callback function introduction
