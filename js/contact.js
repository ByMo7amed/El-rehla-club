const form = document.getElementById("contactForm");
if (form){
  form.addEventListener("submit", e => {
    e.preventDefault();
    document.querySelectorAll(".error").forEach(x => x.textContent = "");
    document.querySelectorAll("input,textarea").forEach(x => x.classList.remove("invalid"));

    const name = document.getElementById("cName").value.trim();
    const email = document.getElementById("cEmail").value.trim();
    const message = document.getElementById("cMessage").value.trim();
    let valid = true;

    if (name.length < 3){
      document.getElementById("cName").classList.add("invalid");
      document.getElementById("cNameError").textContent = "Name must be at least 3 characters.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      document.getElementById("cEmail").classList.add("invalid");
      document.getElementById("cEmailError").textContent = "Please enter a valid email.";
      valid = false;
    }
    if (message.length < 10){
      document.getElementById("cMessage").classList.add("invalid");
      document.getElementById("cMessageError").textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    if (valid){
      document.getElementById("contactSuccess").classList.remove("hidden");
      form.reset();
      setTimeout(() => document.getElementById("contactSuccess").classList.add("hidden"), 5000);
    }
  });
}