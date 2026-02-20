// Toggle Password
function togglePassword(id) {
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}

// REGEX
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9]{10}$/;
const cityRegex = /^[A-Za-z\s]+$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

// SIGNUP
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let valid = true;

        const fullname = document.getElementById("fullname");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const city = document.getElementById("city");
        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirmPassword");

        clearErrors();

        if (fullname.value.trim() === "") {
            showError(fullname, "Full name required");
            valid = false;
        }

        if (!emailRegex.test(email.value)) {
            showError(email, "Invalid email format");
            valid = false;
        }

        if (!phoneRegex.test(phone.value)) {
            showError(phone, "Phone must be 10 digits");
            valid = false;
        }

        if (!cityRegex.test(city.value)) {
            showError(city, "City must contain only letters");
            valid = false;
        }

        if (!passwordRegex.test(password.value)) {
            showError(password, "Min 8 chars with letters & numbers");
            valid = false;
        }

        if (confirmPassword.value !== password.value) {
            showError(confirmPassword, "Passwords do not match");
            valid = false;
        }

        if (valid) {
            const user = {
                fullname: fullname.value,
                email: email.value,
                password: password.value
            };

            localStorage.setItem("registeredUser", JSON.stringify(user));  // the signup credentials will be stored locally as a json object
            alert("Registration Successful!");
            window.location.href = "SignIn.html"; // the page will be redirected to signin page
        }
    });
}

// SIGNIN
const signinForm = document.getElementById("signinForm");

if (signinForm) {
    signinForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail");
        const password = document.getElementById("loginPassword");

        clearErrors();

        const storedUser = JSON.parse(localStorage.getItem("registeredUser"));

        if (!storedUser) {
            alert("No registered user found. Please Sign Up.");
            return;
        }

        if (email.value === storedUser.email &&
            password.value === storedUser.password) {

            alert("Login Successful!");
            window.location.href = "travelapp.html"; 

        } else {
            showError(email, "Invalid credentials");
        }
    });
}

function showError(input, message) {
    const small = input.parentElement.querySelector(".error");   //small tag gets called here
    small.innerText = message;
    input.classList.add("error-border");
    
    
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(e => e.innerText = "");
    document.querySelectorAll("input").forEach(i => i.classList.remove("error-border"));
}
