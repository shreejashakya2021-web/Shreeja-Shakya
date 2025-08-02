

let isUserLoggedIn = true

let user = {
    username: "user123",
    role: "admin",
    isLoggedIn: true
}

if (isUserLoggedIn){
    console.log("You can go to Dashboard Page")

    if (role == "admin") {
        console.log("Welcome to admin page")
    } else if (user.role == "staff") {
        console.log ("Welcome to start Page")
    } else if (user.role == "user") {
        console.log("Welcome User")
    }
} else {
    console.log("Please Login")
}