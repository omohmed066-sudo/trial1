// --- 1. THEME SWITCHING LOGIC ---
const themeBtn = document.getElementById('theme-toggle');
const themeLink = document.getElementById('theme-link');

themeBtn.addEventListener('click', () => {
    if (themeLink.getAttribute('href') === 'style.css') {
        themeLink.setAttribute('href', 'dark-theme.css');
        themeBtn.innerText = "Switch to Light Mode";
    } else {
        themeLink.setAttribute('href', 'style.css');
        themeBtn.innerText = "Switch to Dark Mode";
    }
});

// --- 2. CUSTOM VALIDATION LOGIC (Requirement 36) ---
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Stop form from sending to handle validation first

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    const emailError = document.getElementById('email-error');
    const passError = document.getElementById('pass-error');

    let isValid = true;

    // Reset messages
    emailError.innerText = "";
    passError.innerText = "";

    // Email Check: Must contain @ and .
    if (!email.includes('@') || !email.includes('.')) {
        emailError.innerText = "❌ Please enter a valid university email (e.g., student@fcai.edu).";
        isValid = false;
    }

    // Password Check: Minimum 8 characters (Realistic Requirement)
    if (password.length < 8) {
        passError.innerText = "❌ Password is too short (Minimum 8 characters).";
        isValid = false;
    }

    // If everything is correct, navigate to the next page
    if (isValid) {
        alert("Success! Logging in Student 20250694...");
        window.location.href = "materials.html"; // Navigates to materials after login
    }
});