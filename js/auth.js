const form = document.getElementById("loginForm");
if (form){
  form.addEventListener("submit", e => {
    e.preventDefault();
    document.querySelectorAll(".error").forEach(x => x.textContent = "");
    document.getElementById("loginSuccess").classList.add("hidden");
    document.getElementById("loginError").textContent = "";

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    let valid = true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      document.getElementById("loginEmailError").textContent = "Invalid email.";
      valid = false;
    }
    if (password.length < 6){
      document.getElementById("loginPasswordError").textContent = "Password must be at least 6 characters.";
      valid = false;
    }
    if (!valid) return;

    document.getElementById("loginSuccess").textContent = "✅ Login successful (demo mode).";
    document.getElementById("loginSuccess").classList.remove("hidden");
  });
}