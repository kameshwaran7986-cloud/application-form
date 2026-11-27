
function login() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;
    if (u == "sathyabama" && p == "student@123") {
        document.getElementById("msg").innerHTML = "Login Successful";
        document.getElementById("login").style.display = "none";
        document.getElementById("register").style.display = "block";
    }
    else {
        document.getElementById("msg").innerHTML = "Invalid Username or Password";
    }
}
function submitForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let age = document.getElementById("age").value;
    let phone = document.getElementById("phone").value;
    let gender = document.getElementById("gender").value;
    let dept = document.getElementById("dept").value;
    let event = document.getElementById("event").value;
    let address = document.getElementById("address").value;
    if (name == "" || email == "" || age == "" ||
        phone == "" || dob == "" || gender == "" ||
        dept == "" || event == "" || address == "") {
        alert("Please fill all the details");
    }
    else if (age <= 0 || age >= 30) {
        alert("Age should be below 30");
    }
    else if (phone.length != 10 || isNaN(phone)) {
        alert("Enter a valid 10 digit phone number");
    }
    else {
        document.getElementById("result").innerHTML =
        "Registration Successful!";
    }
}
