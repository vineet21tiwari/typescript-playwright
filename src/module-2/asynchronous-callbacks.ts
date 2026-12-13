// const greet = (): void =>{
//     console.log("Hello students")
// }

// const execute = (callback: () => void ): void => {
//     console.log("Executing function");
//    callback();
// }

// execute(greet)

const loadDashboard = (username: string): void=>{
    console.log("Dashboard loaded")
    console.log(`Welcome ${username}`)
}

const login = (onSuccess: (username: string)=> void, onfailure: (error : string)=> void): void=>{
    console.log("Login started")

    setTimeout(()=>{
        const username: string = "Vineet"
        const isLoginSuccessful: boolean = false;

        if(isLoginSuccessful){
            console.log("Login successful")
            onSuccess(username);
        }
        else{
            onfailure("InvalidCredentials")
        }
    },5000);
}
const handleError = (error : string): void =>{
    console.log("Login falied", error)
}


login(loadDashboard,handleError);
