document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const emailOrPhone = document.getElementById("emailOrPhone").value.trim();
  const password = document.getElementById("password").value.trim();
  const countryCode = document.getElementById("countryCode").value;
  const userError = document.getElementById("userError");
  const passwordError = document.getElementById("passwordError");

  // Regex patterns
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^\d{7,12}$/; // only digits for local number

  let valid = true;

  // Reset errors
  userError.textContent = "";
  passwordError.textContent = "";

  // Check if it's email or phone
  const isEmail = emailPattern.test(emailOrPhone);
  const isPhone = phonePattern.test(emailOrPhone);

  if (!isEmail && !isPhone) {
    userError.textContent = "Enter a valid email or phone number.";
    valid = false;
  }

  if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters long.";
    valid = false;
  }

  if (valid) {
    let fullPhone = isPhone ? `${countryCode}${emailOrPhone}` : "";
    alert(`🎉 Congratulations! Login successful.\n${isEmail ? "Email" : "Phone"}: ${isEmail ? emailOrPhone : fullPhone}`);
    document.getElementById("loginForm").reset();
  }
});
