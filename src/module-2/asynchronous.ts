// console.log("A");

// setTimeout(() => {
//     console.log("B");
// }, 2000);

// console.log("C");

// setTimeout(() => {
//     console.log("D");
// }, 1000);

// console.log("E");

// Create three functions:
// login()
// - downloadFile() — completes after 5 seconds.
// - loadProfile() — completes after 2 seconds.
// - loadNotifications() — completes after 1 second.

const login = (): void =>{
    setTimeout(()=>{
        console.log("login successful")
    },5000);
};

const loadProfile = (): void =>{
    setTimeout(()=>{
        console.log("Profile loaded")
    },2000);
};

const loadNotifications = (): void =>{
    setTimeout(()=>{
        console.log("nOTIFICATIONS MLOADED")
    },1000)
}

console.log("Application started");

login();
loadProfile();
loadNotifications();


console.log("All requests inititated")


