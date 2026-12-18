let uname = getElementById("username");
let pass = getElementById("password");
let btn = getElementById("loginBtn");

btn.addEventListener("click", () => {
    if (uname == "admin@gmail.com" && pass == "admin123")
        alert("Login Successful!!")
    else
        alert("Invalid username or password")

})