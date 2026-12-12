// const greet = (): void =>{
//     console.log("Hello students")
// }

// const execute = (callback: () => void ): void => {
//     console.log("Executing function");
//    callback();
// }

// execute(greet)

const loadDashboard = (): void=>{
    console.log("Dashboard loaded")
}

const login = (callback: ()=> void): void=>{
    console.log("Login started")

    setTimeout(()=>{
        console.log("Login Successful");
        callback();
    },5000)
}

login(loadDashboard)