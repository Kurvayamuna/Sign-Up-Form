// Select the form
document.getElementById("myForm").addEventListener("submit", function (event) {

    // Stop form submission
    event.preventDefault();

    // Get values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let message = document.getElementById("message");

    // Clear old message
    message.innerHTML = "";

    // Check empty fields
    if (name === "" || email === "" || password === "" || confirmPassword === "") {
        message.innerHTML = "All fields are required.";
        message.style.color = "red";
        return;
    }

    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        message.innerHTML = "Enter a valid email address.";
        message.style.color = "red";
        return;
    }

    // Password length
    if (password.length < 6) {
        message.innerHTML = "Password must be at least 6 characters.";
        message.style.color = "red";
        return;
    }

    // Password match
    if (password !== confirmPassword) {
        message.innerHTML = "Passwords do not match.";
        message.style.color = "red";
        return;
    }

    // Success message
    message.innerHTML = "Form submitted successfully!";
    message.style.color = "green";

    // Reset form
    document.getElementById("myForm").reset();
});

