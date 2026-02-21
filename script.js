const password = document.getElementById("password");
const toggleBtn = document.getElementById("togglePassword");

toggleBtn.addEventListener("click", function() {
    if (password.type === "password") {
        password.type = "text";
        toggleBtn.textContent = "Hide";
    } else {
        password.type = "password";
        toggleBtn.textContent = "Show";
    }
});

document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let passValue = password.value.trim();

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";

    if (name === "") {
        document.getElementById("nameError").innerHTML = "⚠ Name is required";
        isValid = false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        document.getElementById("emailError").innerHTML = "⚠ Invalid email format";
        isValid = false;
    }

    if (passValue.length < 6) {
        document.getElementById("passwordError").innerHTML = "⚠ Minimum 6 characters";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("successMessage").innerHTML =
            '<div class="success-popup">✅ Form Submitted Successfully!</div>';
    }
});