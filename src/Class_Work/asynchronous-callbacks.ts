// const loadDashboard = (username: string): void=>{
//     console.log("Dashboard loaded")
//     console.log(`Welcome ${username}`)
// }

// const login = (onSuccess: (username: string)=> void, onfailure: (error : string)=> void): void=>{
//     console.log("Login started")

//     setTimeout(()=>{
//         const username: string = "Vineet"
//         const isLoginSuccessful: boolean = false;

//         if(isLoginSuccessful){
//             console.log("Login successful")
//             onSuccess(username);
//         }
//         else{
//             onfailure("InvalidCredentials")
//         }
//     },5000);
// }
// const handleError = (error : string): void =>{
//     console.log("Login falied", error)
// }


// login(loadDashboard,handleError);

//=================================================================================

// Create a function processPayment() that simulates an online payment taking 3 seconds.

// Requirements:
// - Define an amount of ₹5,000.
// - Use a boolean variable isPaymentSuccessful.
// - If payment succeeds, call onSuccess() and pass the amount.
// - If payment fails, call onFailure() and pass "Insufficient balance".
// Expected output – Success:
// Payment started
// Payment successful
// Receipt generated for Rs. 5000


// Expected output – Failure:
// Payment started
// Payment failed: Insufficient balance

const processPayment = (onSuccess: (amount: number)=> void, onFailure: (error: string)=> void): void=>{
    console.log("Payment started")
    const amount: number = 5000;
    const isPaymentSuccessful: boolean = true;

    setTimeout(()=>{
        if(isPaymentSuccessful){
            console.log("Payment successful")
            onSuccess(amount);
        }
        else{
            console.log("Payment failed: Insufficient balance")
            onFailure("Insufficient balance")
        }
    },3000);
}
 
processPayment()

 
