function login() {
   
    // You can perform login validation and authentication here
    // For simplicity, let's just display an alert
    const username=document.getElementById('loginUsername').value;
    const password=document.getElementById('loginPassword').value;
    console.log(`Login clicked. Username: ${username}, Password: ${password}`);
    // console.log("Username:",username);
    // console.log("Password:",password);
    // alert('Login data has been logged to the console.');
}
 
function register() {
   
const name=document.getElementById('registerName').value.trim();
const email=document.getElementById('registerEmail').value.trim();
const username=document.getElementById('registerUsername').value.trim();
const password=document.getElementById('registerPassword').value.trim();
 
    // Frontend validation for registration form
    if(!name||!email||!username||!password){
        console.log("All fields are mandatory and cannot be empty.");
        return;
    }
    const usernameRegex=/^[a-zA-Z0-9]+$/;
    if(!usernameRegex.test(username)){
        console.log(`Register clicked. Name: ${name}, Email: ${email}, Username: ${username}, Password: ${password}`);
        return;
    }
 
    // Validate email format
    const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(username)){
        console.log(`Register clicked. Name: ${name}, Email: ${email}, Username: ${username}, Password: ${password}`);
        return;
    }
 
    // Validate username (no special characters)
   
 
    // Validate password (at least 8 characters, one capital letter, and one numeric)
    if(password.length<8){
        console.log("Passwords should be at least 8 digits.");
        return;
    }
    if(!/[A-Z]/.test(password)){
        console.log("Passwords must contain at least one capital letter.");
        return;
    }
    if(!/[0-9]/.test(password)){
        console.log("Passwords must contain at least one numeric digit.");
        return;
    }
    console.alert("Registration successful! ");
    console.log("---Registration Successful---");
    console.log("Name:",name);
    console.log("Email:",email);
    console.log("Username:",username);
    console.log("Password:",password);
 
}
module.exports = { login, register };
 
 