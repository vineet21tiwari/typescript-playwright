// login(5 sec) ----> loadDashbaord(2 sec) ------>retreiveUserProfile ( 3 sec) -----> load notifcations ( 1 sec)
                                                                                    //         |
                                                                                    //         |
                                                                                    //         |
                                                                                    //    Load account settings( 2sec)     
// 2 . using promises
// login()
//     .then(()=> loadDashboard())
//     .then(()=> loadProfile())
//     .then(()=> loadNotifications())
//     .then(()=> loadSettings())
//     .catch(handleError)

// promise : it represents operation that may : successful, fail or remain pending
// pending state (operation is still in progress)--------Success----------> Fulfilled (operation completed successfully)
//     |
//     |
//     |
//  failure 
//     |
//     |
// Rejected ( operation failed)

const myPromise = new Promise<string>((resolve,reject)=>{
    const isSuccessful: boolean = true;
    if(isSuccessful){
        resolve("operation successful");
    }
    else{
        reject("Operation failed")
    }
});

const loadDashboard = (username: string): void=>{
    console.log("Dashboard loaded")
    console.log(`Welcome ${username}`)
}

const login = (): Promise<string> =>{
    console.log("Login successful")

    return new Promise<string>((resolve,reject)=>{
        setTimeout(()=>{
            let username : string = "";
            const isLoginSuccessful: boolean = true;

            if(isLoginSuccessful){
                username = "Admin";
                resolve(username)
            }
            else{
                reject("Invalid credentials")
            }
        },5000)
    })
}
const handleError = (error : string): void =>{
    console.log("Login falied", error)
}


login().then((username: string)=>{
    console.log(username)
})
