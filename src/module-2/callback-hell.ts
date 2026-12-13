// login(5 sec) ----> loadDashbaord(2 sec) ------>retreiveUserProfile ( 3 sec) -----> load notifcations ( 1 sec)
                                                                                    //         |
                                                                                    //         |
                                                                                    //         |
                                                                                    //    Load account settings( 2sec)     
// 1 . using callbacks
// login(()=>{
//     loadDashboard(()=>{
//         loadProfile(()=>{
//             loadNotifications(()=>{
//                 loadSettings();
//             })
//         })
//     })
// })


// 2 . using promises
// login()
//     .then(()=> loadDashboard())
//     .then(()=> loadProfile())
//     .then(()=> loadNotifications())
//     .then(()=> loadSettings())
//     .catch(handleError)


// //3 . Async/Await
// await login();
// await loadDashbaord();
// await loadProfile();
// await loadNotifications();
// await laodSettings();