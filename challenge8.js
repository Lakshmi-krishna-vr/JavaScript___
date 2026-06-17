let password = prompt("Enter Password:");

let isValid = true;

console.log("===== PASSWORD VALIDATION REPORT =====");

// Check Length
if (password.length < 8) {
    console.log("❌ Password must contain at least 8 characters");
    isValid = false;
}

// Check Uppercase Letter
if (!/[A-Z]/.test(password)) {
    console.log("❌ Password must contain at least one uppercase letter");
    isValid = false;
}

// Check Lowercase Letter
if (!/[a-z]/.test(password)) {
    console.log("❌ Password must contain at least one lowercase letter");
    isValid = false;
}

// Check Number
if (!/[0-9]/.test(password)) {
    console.log("❌ Password must contain at least one number");
    isValid = false;
}

// Final Result
if (isValid) {
    console.log("✅ Strong Password");
} else {
    console.log("❌ Password Validation Failed");
}