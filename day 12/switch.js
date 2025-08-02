

let user = {
    username: "user123",
    role: "staff",
    isLoggedIn: true
}

switch (user.role){
    case "user":
    console.log("Welcome user");
    break;
    case "staff":
    console.log("Welcome staff")
    break;
    case "manager":
    console.log("Welcome manager")
    break;
    case "admin":
        console.log("Welcome admin")
        break;
        default:
            console.log("Welcome guest")
}