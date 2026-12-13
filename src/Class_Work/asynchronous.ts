// Create three functions:
// - downloadFile() — completes after 5 seconds.
// - loadProfile() — completes after 2 seconds.
// - loadNotifications() — completes after 1 second.

const downloadFile = (): void => {
    setTimeout(() => {
        console.log("File downloaded successfully.");
    }, 5000);
};

const loadProfile = (): void => {
    setTimeout(() => {
        console.log("Profile loaded successfully.");
    }, 2000);
};

const loadNotifications = (): void => {
    setTimeout(() => {
        console.log("Notifications loaded successfully.");
    }, 1000);
};

console.log("Application started.");
downloadFile();
loadProfile();
loadNotifications();

console.log("All requests initiated. Waiting for completion...");



console.log("=============================================================="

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
   